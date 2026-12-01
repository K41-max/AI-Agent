"use client";
import { useState, useEffect, useRef } from "react";
import { ShieldAlert, Play, Terminal, CheckCircle2, AlertTriangle } from "lucide-react";

export default function SecurityPanel() {
  const [target, setTarget] = useState("");
  const [logs, setLogs] = useState<string[]>([
    "Strix Terminal v1.0.0 (Web Emulator)",
    "Waiting for target URL...",
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  // ログが更新されたら一番下までスクロール
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;
    
    setIsScanning(true);
    setLogs((prev) => [...prev, `$ strix --target ${target} --headless`]);
    
    try {
      const res = await fetch("/api/agent/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to start scan");
      
      setLogs((prev) => [...prev, `[INFO] Job dispatched. ID: ${data.jobId}`, "[INFO] GitHub Actions worker started."]);
      
      // ログのポーリング（モックではなく実際のステータスを取得）
      const pollInterval = setInterval(async () => {
        const statusRes = await fetch(`/api/agent/security/${data.jobId}`);
        const statusData = await statusRes.json();
        
        // ステータスに応じてターミナル風のログを追加
        if (statusData.status === "running") {
           // 実際にはGitHub ActionsのログをAPI経由で取得するのが理想ですが、ここではUIデモ用のログ
           setLogs((prev) => [...prev, "[*] Scanning endpoints...", "[*] Testing XSS vectors..."]);
        } else if (statusData.status === "done") {
          setLogs((prev) => [...prev, "[+] Scan completed successfully.", "[+] Report generated."]);
          setIsScanning(false);
          clearInterval(pollInterval);
        } else if (statusData.status === "failed") {
          setLogs((prev) => [...prev, "[-] Scan failed."]);
          setIsScanning(false);
          clearInterval(pollInterval);
        }
      }, 3000);

    } catch (err: any) {
      setLogs((prev) => [...prev, `[ERROR] ${err.message}`]);
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 max-w-5xl mx-auto gap-4">
      <div className="flex items-center gap-3 mb-2">
        <ShieldAlert className="text-red-400" size={28} />
        <h2 className="text-xl font-semibold">Strix Vulnerability Scanner</h2>
      </div>

      <form onSubmit={handleScan} className="flex gap-2">
        <input
          type="url"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="https://your-authorized-target.com"
          className="flex-1 bg-[#16181d] border border-border rounded-lg px-4 py-2 outline-none focus:border-accent"
          disabled={isScanning}
        />
        <button
          type="submit"
          disabled={isScanning || !target}
          className="bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
        >
          <Play size={16} /> {isScanning ? "Scanning..." : "Start Scan"}
        </button>
      </form>

      {/* ターミナル風UI */}
      <div className="flex-1 bg-[#09090b] border border-border rounded-xl overflow-hidden flex flex-col shadow-2xl">
        <div className="bg-[#18181b] px-4 py-2 flex items-center gap-2 border-b border-border">
          <Terminal size={14} className="text-muted" />
          <span className="text-xs text-muted font-mono">strix-agent@cloud:~</span>
        </div>
        <div 
          ref={terminalRef}
          className="flex-1 p-4 font-mono text-sm overflow-y-auto space-y-1 text-[#a1a1aa] leading-relaxed"
        >
          {logs.map((log, i) => {
            let color = "text-[#a1a1aa]";
            if (log.startsWith("$")) color = "text-white font-bold";
            if (log.includes("[+]")) color = "text-green-400";
            if (log.includes("[ERROR]")) color = "text-red-400";
            if (log.includes("[*]")) color = "text-blue-400";
            return (
              <div key={i} className={color}>
                {log}
              </div>
            );
          })}
          {isScanning && (
            <div className="flex items-center gap-2 text-blue-400 mt-2">
              <span className="animate-pulse">▌</span> Waiting for agent output...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
