import { createJob, markDispatched } from "@/lib/jobs";

const ALLOWED = (process.env.STRIX_ALLOWED_DOMAINS || "").split(",").filter(Boolean);
const OWNER = process.env.GITHUB_REPO_OWNER!;
const REPO = process.env.GITHUB_REPO_NAME!;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN!;

export async function POST(req: Request) {
  const { target } = await req.json();
  let host: string;
  try {
    host = new URL(target).hostname;
  } catch {
    return Response.json({ error: "URLが不正です" }, { status: 400 });
  }
  if (!ALLOWED.includes(host)) {
    return Response.json({ error: "対象ドメインが許可されていません" }, { status: 403 });
  }

  const jobId = createJob(target);
  const callbackUrl = `${process.env.APP_BASE_URL}/api/agent/security/callback`;

  const res = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/actions/workflows/strix-scan.yml/dispatches`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({
        ref: "main",
        inputs: { job_id: jobId, target, callback_url: callbackUrl },
      }),
    }
  );

  if (!res.ok) {
    const text = await res.text();
    return Response.json({ error: `GitHub dispatch失敗: ${text}` }, { status: 502 });
  }

  markDispatched(jobId); // status を "running" に
  return Response.json({ jobId, status: "running" });
}
