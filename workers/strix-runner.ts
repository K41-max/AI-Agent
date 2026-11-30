import { spawn } from "node:child_process";
import { updateJob } from "../lib/jobs";

const [jobId, target] = process.argv.slice(2);
if (!jobId || !target) process.exit(1);

updateJob(jobId, "running");

const proc = spawn(
  "strix",
  ["--target", target, "-n", "--headless"],
  {
    env: {
      ...process.env,
      STRIX_LLM: process.env.STRIX_LLM!,
      LLM_API_KEY: process.env.NVIDIA_API_KEY!,
      LLM_API_BASE: "https://integrate.api.nvidia.com/v1",
    },
  }
);

let output = "";
proc.stdout.on("data", (d) => (output += d.toString()));
proc.stderr.on("data", (d) => (output += d.toString()));

proc.on("close", (code) => {
  updateJob(jobId, code === 0 ? "done" : "failed", output.slice(-20000));
});