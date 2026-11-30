import { db } from "./db";

export type JobStatus = "queued" | "running" | "done" | "failed";

export function createJob(target: string): string {
  const id = crypto.randomUUID();
  db.prepare("INSERT INTO security_jobs (id, target, status) VALUES (?, ?, 'queued')").run(id, target);
  return id;
}

export function markDispatched(id: string) {
  db.prepare("UPDATE security_jobs SET status = 'running' WHERE id = ?").run(id);
}

export function updateJob(id: string, status: JobStatus, result?: string) {
  db.prepare("UPDATE security_jobs SET status = ?, result = ? WHERE id = ?").run(status, result ?? null, id);
}

export function getJob(id: string) {
  return db.prepare("SELECT * FROM security_jobs WHERE id = ?").get(id) as
    | { id: string; target: string; status: JobStatus; result: string | null }
    | undefined;
}
