"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, CheckCircle2, XCircle, Terminal, Clock } from "lucide-react"

export default function AutoHealPage() {
  const logs = [
    { id: 1, action: "Restart Pod", target: "auth-service-pod-xyz", reason: "Healthcheck failed 3x", status: "success", time: "2 mins ago", duration: "4.2s" },
    { id: 2, action: "Block IP", target: "192.168.1.104", reason: "Brute force detection (>20 req/min)", status: "success", time: "15 mins ago", duration: "120ms" },
    { id: 3, action: "Scale Up", target: "api-gateway deployment", reason: "CPU > 85% for 5m", status: "success", time: "1 hour ago", duration: "14.5s" },
    { id: 4, action: "Clear Cache", target: "redis-cluster", reason: "Memory > 90%", status: "failed", time: "3 hours ago", duration: "2.1s", error: "Permission denied (RBAC)" },
    { id: 5, action: "Restart Pod", target: "worker-node-3", reason: "OOM Killed", status: "success", time: "5 hours ago", duration: "5.8s" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <RefreshCw className="h-6 w-6 text-blue-500" />
            Auto-Healing Engine
          </h2>
          <p className="text-sm text-zinc-400">Log of all automated remediation actions taken by the system.</p>
        </div>
        <div className="flex gap-4 text-sm">
            <div className="flex flex-col items-end">
                <span className="text-zinc-500">Actions (24h)</span>
                <span className="text-xl font-bold text-white">124</span>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-zinc-500">Success Rate</span>
                <span className="text-xl font-bold text-emerald-400">98.2%</span>
            </div>
        </div>
      </div>

      <div className="space-y-4">
        {logs.map((log) => (
          <Card key={log.id} className="bg-zinc-950 border-white/10 p-0 overflow-hidden">
            <div className="p-5 flex items-start justify-between">
              <div className="flex gap-4">
                <div className="mt-0.5">
                  {log.status === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-white">{log.action}</h3>
                    <Badge variant="outline" className={`uppercase text-[10px] tracking-wider px-2 py-0 h-5 ${log.status === 'success' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-red-500/30 text-red-400 bg-red-500/10'}`}>
                        {log.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 mt-2 text-sm mb-4">
                    <div className="flex gap-2">
                        <span className="text-zinc-500">Target:</span>
                        <span className="text-zinc-200 font-mono text-xs mt-0.5">{log.target}</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="text-zinc-500">Trigger:</span>
                        <span className="text-blue-400">{log.reason}</span>
                    </div>
                  </div>

                  {log.error && (
                      <div className="mt-2 p-3 bg-red-500/10 border border-red-500/20 rounded-md text-sm text-red-400 flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                          <span className="font-mono text-xs">{log.error}</span>
                      </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 text-xs font-medium text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {log.time}
                </div>
                <div className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" /> {log.duration}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Needed to import AlertTriangle at the top
import { AlertTriangle } from "lucide-react"
