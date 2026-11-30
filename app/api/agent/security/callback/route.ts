import { updateJob, getJob } from "@/lib/jobs";

const CALLBACK_TOKEN = process.env.STRIX_CALLBACK_TOKEN;

export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (CALLBACK_TOKEN && auth !== `Bearer ${CALLBACK_TOKEN}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const { jobId, report, vulnerabilities } = await req.json();
  if (!getJob(jobId)) {
    return Response.json({ error: "job not found" }, { status: 404 });
  }

  updateJob(jobId, "done", JSON.stringify({ report, vulnerabilities }));
  return Response.json({ ok: true });
}
