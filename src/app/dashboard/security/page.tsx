"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, AlertTriangle, ShieldCheck, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function SecurityPage() {
  const events = [
    { id: 1, type: "Failed Login Burst", source: "192.168.1.104", severity: "high", time: "2 mins ago", action: "Blocked IP" },
    { id: 2, type: "Unauthorized API Call", source: "10.0.0.52", severity: "medium", time: "15 mins ago", action: "Logged" },
    { id: 3, type: "Port Scan Detected", source: "External (45.33.x.x)", severity: "critical", time: "1 hour ago", action: "Dropped Traffic" },
    { id: 4, type: "Rate Limit Exceeded", source: "User ID: 8932", severity: "low", time: "2 hours ago", action: "Throttled" },
    { id: 5, type: "Suspicious Token Usage", source: "Unknown Device", severity: "high", time: "5 hours ago", action: "Token Revoked" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Security Events</h2>
          <p className="text-sm text-zinc-400">Monitor and respond to suspicious activity and potential threats.</p>
        </div>
        <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-500/10 px-3 py-1">
          <ShieldCheck className="h-4 w-4 mr-2 inline" /> System Secure
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-zinc-950 border-white/10 p-5 flex flex-col items-center justify-center text-center">
            <div className="h-12 w-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-3">
                <AlertTriangle className="h-6 w-6 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-white">12</div>
            <div className="text-sm text-zinc-500 mt-1">Critical Events (24h)</div>
        </Card>
        <Card className="bg-zinc-950 border-white/10 p-5 flex flex-col items-center justify-center text-center">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3">
                <Shield className="h-6 w-6 text-amber-500" />
            </div>
            <div className="text-3xl font-bold text-white">45</div>
            <div className="text-sm text-zinc-500 mt-1">Blocked IPs (24h)</div>
        </Card>
        <Card className="bg-zinc-950 border-white/10 p-5 flex flex-col items-center justify-center text-center">
            <div className="h-12 w-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-3">
                <Activity className="h-6 w-6 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-white">8,492</div>
            <div className="text-sm text-zinc-500 mt-1">Scans Analyzed (24h)</div>
        </Card>
      </div>

      <Card className="bg-zinc-950 border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-medium text-white">Recent Detections</h3>
            <div className="relative w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                <Input placeholder="Search events or IPs..." className="bg-white/5 border-white/10 pl-9 h-9 text-sm focus-visible:ring-1 focus-visible:ring-blue-500" />
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-zinc-400 bg-white/5 uppercase border-b border-white/10">
                    <tr>
                        <th className="px-6 py-3 font-medium">Event Type</th>
                        <th className="px-6 py-3 font-medium">Source</th>
                        <th className="px-6 py-3 font-medium">Severity</th>
                        <th className="px-6 py-3 font-medium">Time</th>
                        <th className="px-6 py-3 font-medium">Action Taken</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {events.map((event) => (
                        <tr key={event.id} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-6 py-4 font-medium text-zinc-200">{event.type}</td>
                            <td className="px-6 py-4 font-mono text-xs text-zinc-400">{event.source}</td>
                            <td className="px-6 py-4">
                                <SeverityBadge level={event.severity} />
                            </td>
                            <td className="px-6 py-4 text-zinc-500">{event.time}</td>
                            <td className="px-6 py-4">
                                <span className="text-emerald-400 font-medium">{event.action}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  )
}

function SeverityBadge({ level }: { level: string }) {
    const styles = {
        critical: "bg-red-500/10 text-red-500 border-red-500/20",
        high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
        medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
        low: "bg-blue-500/10 text-blue-500 border-blue-500/20"
    }
    
    return (
        <Badge variant="outline" className={`uppercase text-[10px] tracking-wider px-2 py-0.5 ${styles[level as keyof typeof styles] || styles.low}`}>
            {level}
        </Badge>
    )
}

// Needed to import Activity at the top
import { Activity } from "lucide-react"
