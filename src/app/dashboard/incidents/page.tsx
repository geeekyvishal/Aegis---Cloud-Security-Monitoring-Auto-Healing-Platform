"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, CheckCircle2, User, MoreVertical, Plus } from "lucide-react"

export default function IncidentsPage() {
  const incidents = [
    { 
      id: "INC-2041", 
      title: "API Gateway Latency Spike", 
      status: "investigating", 
      severity: "high", 
      owner: "Vishal S.", 
      time: "45 mins ago",
      desc: "p99 latency exceeded 500ms for /api/v1/auth endpoints."
    },
    { 
      id: "INC-2040", 
      title: "Worker Node 3 OOM Crash", 
      status: "mitigated", 
      severity: "critical", 
      owner: "System", 
      time: "2 hours ago",
      desc: "Container exceeded memory limits. Auto-heal restarted pod."
    },
    { 
      id: "INC-2039", 
      title: "Redis Cache Miss Rate High", 
      status: "open", 
      severity: "medium", 
      owner: "Unassigned", 
      time: "5 hours ago",
      desc: "Cache hit ratio dropped below 60% threshold."
    },
    { 
      id: "INC-2038", 
      title: "Database Primary Failover", 
      status: "resolved", 
      severity: "critical", 
      owner: "DBA Team", 
      time: "1 day ago",
      desc: "Automated failover triggered due to hardware fault. Recovered successfully."
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Incident Management</h2>
          <p className="text-sm text-zinc-400">Track, assign, and resolve system anomalies.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="mr-2 h-4 w-4" /> Create Incident
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
          <StatusCard label="Open" count="1" color="text-zinc-300" border="border-zinc-500/30" />
          <StatusCard label="Investigating" count="1" color="text-amber-400" border="border-amber-500/30" />
          <StatusCard label="Mitigated" count="1" color="text-blue-400" border="border-blue-500/30" />
          <StatusCard label="Resolved (7d)" count="14" color="text-emerald-400" border="border-emerald-500/30" />
      </div>

      <div className="space-y-4">
        {incidents.map((incident) => (
          <Card key={incident.id} className="bg-zinc-950 border-white/10 p-5 hover:border-white/20 transition-colors cursor-pointer group">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="mt-1">
                  <StatusIcon status={incident.status} />
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono text-zinc-500">{incident.id}</span>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">{incident.title}</h3>
                    <SeverityBadge level={incident.severity} />
                  </div>
                  <p className="text-sm text-zinc-400 mb-3 max-w-3xl">{incident.desc}</p>
                  <div className="flex items-center gap-4 text-xs font-medium text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {incident.time}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" /> {incident.owner}
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5 uppercase tracking-wider text-[10px]">
                      {incident.status}
                    </div>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function StatusCard({ label, count, color, border }: any) {
    return (
        <Card className={`bg-zinc-950/50 border-white/5 p-4 border-l-4 ${border}`}>
            <div className="text-sm text-zinc-500 font-medium mb-1">{label}</div>
            <div className={`text-2xl font-bold ${color}`}>{count}</div>
        </Card>
    )
}

function StatusIcon({ status }: { status: string }) {
    switch(status) {
        case 'open': return <AlertTriangle className="h-5 w-5 text-zinc-400" />
        case 'investigating': return <Clock className="h-5 w-5 text-amber-400" />
        case 'mitigated': return <AlertTriangle className="h-5 w-5 text-blue-400" />
        case 'resolved': return <CheckCircle2 className="h-5 w-5 text-emerald-400" />
        default: return <AlertTriangle className="h-5 w-5 text-zinc-400" />
    }
}

function SeverityBadge({ level }: { level: string }) {
    const styles = {
        critical: "bg-red-500/10 text-red-500 border-red-500/20",
        high: "bg-orange-500/10 text-orange-500 border-orange-500/20",
        medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
        low: "bg-blue-500/10 text-blue-500 border-blue-500/20"
    }
    
    return (
        <Badge variant="outline" className={`uppercase text-[10px] tracking-wider px-2 py-0 h-5 ${styles[level as keyof typeof styles] || styles.low}`}>
            {level}
        </Badge>
    )
}
