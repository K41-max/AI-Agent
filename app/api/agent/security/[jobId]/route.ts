import { getJob } from "@/lib/jobs";

export async function GET(_: Request, { params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const job = getJob(jobId);
  if (!job) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(job);
}