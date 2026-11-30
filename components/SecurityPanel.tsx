"use client";
import { useState } from "react";

export default function SecurityPanel() {
  const [target, setTarget] = useState("");
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    const res = await fetch("/api/agent/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target }),
    });
    const data = await res.json();
    poll(data.jobId);
  }

  async function poll(jobId: string) {
    const interval = setInterval(async () => {
      const res = await fetch(`/api/agent/security/${jobId}`);
      const data = await res.json();
      setJob(data);
      if (data.status === "done" || data.status === "failed") {
        clearInterval(interval);
        setLoading(false);
      }
    }, 3000);
  }

  return (
    <div>
      <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://your-app.com" />
      <button onClick={submit} disabled={loading}>スキャン開始</button>
      {job && <pre>{JSON.stringify(job, null, 2)}</pre>}
    </div>
  );
}