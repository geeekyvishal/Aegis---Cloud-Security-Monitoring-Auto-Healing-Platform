"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ClipboardList, Search, Filter } from "lucide-react"

export default function AuditPage() {
  const logs = [
    { id: "AL-8921", actor: "Vishal S. (admin)", action: "Updated Alert Rule", details: "Changed 'High CPU' threshold from 80% to 85%", time: "10 mins ago" },
    { id: "AL-8920", actor: "System (Auto-Heal)", action: "Container Restart", details: "Target: auth-service-pod-xyz", time: "25 mins ago" },
    { id: "AL-8919", actor: "Jane Doe (operator)", action: "Resolved Incident", details: "INC-2038: Database Primary Failover", time: "1 hour ago" },
    { id: "AL-8918", actor: "Vishal S. (admin)", action: "Manual Scale Event", details: "Scaled api-gateway to 5 replicas", time: "3 hours ago" },
    { id: "AL-8917", actor: "System (Security)", action: "IP Block Created", details: "IP: 192.168.1.104 (Brute Force)", time: "5 hours ago" },
    { id: "AL-8916", actor: "Jane Doe (operator)", action: "Login", details: "Successful authentication (MFA)", time: "8 hours ago" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ClipboardList className="h-6 w-6 text-zinc-400" />
            Audit Logs
          </h2>
          <p className="text-sm text-zinc-400">Immutable record of all system and user actions.</p>
        </div>
        <div className="flex items-center gap-2">
            <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                <Input placeholder="Search logs..." className="bg-zinc-950 border-white/10 pl-9 h-9 text-sm focus-visible:ring-1 focus-visible:ring-blue-500" />
            </div>
            <div className="p-2 border border-white/10 rounded-md bg-zinc-950 text-zinc-400 hover:text-white cursor-pointer">
                <Filter className="h-4 w-4" />
            </div>
        </div>
      </div>

      <Card className="bg-zinc-950 border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-zinc-400 bg-white/5 uppercase border-b border-white/10">
                    <tr>
                        <th className="px-6 py-3 font-medium">Log ID</th>
                        <th className="px-6 py-3 font-medium">Actor</th>
                        <th className="px-6 py-3 font-medium">Action</th>
                        <th className="px-6 py-3 font-medium">Details</th>
                        <th className="px-6 py-3 font-medium">Time</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-zinc-300">
                    {logs.map((log) => (
                        <tr key={log.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-6 py-4 font-mono text-xs text-zinc-500">{log.id}</td>
                            <td className="px-6 py-4 font-medium flex items-center gap-2">
                                {log.actor.includes('System') ? (
                                    <Badge variant="outline" className="text-[10px] uppercase border-blue-500/30 text-blue-400 bg-blue-500/10 px-1 py-0 h-4">System</Badge>
                                ) : (
                                    <div className="h-5 w-5 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                                        {log.actor.charAt(0)}
                                    </div>
                                )}
                                <span>{log.actor}</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-white">{log.action}</td>
                            <td className="px-6 py-4 text-zinc-400">{log.details}</td>
                            <td className="px-6 py-4 text-zinc-500 whitespace-nowrap">{log.time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  )
}
