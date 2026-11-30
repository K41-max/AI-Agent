import { createJob } from "@/lib/jobs";
import { spawn } from "node:child_process";
import path from "node:path";

const ALLOWED = (process.env.STRIX_ALLOWED_DOMAINS || "").split(",").filter(Boolean);

export async function POST(req: Request) {
  const { target } = await req.json();
  const host = new URL(target).hostname;
  if (!ALLOWED.includes(host)) {
    return Response.json({ error: "対象ドメインが許可されていません" }, { status: 403 });
  }

  const jobId = createJob(target);
  // ワーカーを非同期起動（本体リクエストは即座に返す）
  spawn("npm", ["run", "strix:worker", "--", jobId, target], {
    detached: true,
    stdio: "ignore",
    cwd: process.cwd(),
  }).unref();

  return Response.json({ jobId, status: "queued" });
}