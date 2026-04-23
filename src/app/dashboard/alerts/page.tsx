"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, Play, Plus, Power, Settings2, Trash2 } from "lucide-react"

export default function AlertsPage() {
  const rules = [
    { id: 1, name: "High CPU Usage", condition: "CPU > 85% for 5m", action: "Scale Service (+1 pod)", status: "active", target: "All Production Services" },
    { id: 2, name: "Service Unavailable", condition: "Healthcheck failed 3x", action: "Restart Container & PagerDuty", status: "active", target: "API Gateway, Auth" },
    { id: 3, name: "Memory Leak Detected", condition: "Memory > 90% & increasing", action: "Restart Pod", status: "active", target: "Worker Nodes" },
    { id: 4, name: "Brute Force Attack", condition: "Failed logins > 20/min", action: "Block IP (Cloudflare)", status: "active", target: "Auth Service" },
    { id: 5, name: "Database Latency", condition: "Query > 2000ms", action: "Slack Alert", status: "disabled", target: "PostgreSQL Primary" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Alerts & Rules Engine</h2>
          <p className="text-sm text-zinc-400">Configure conditions and automated actions.</p>
        </div>
        <Button className="bg-white text-black hover:bg-zinc-200">
          <Plus className="mr-2 h-4 w-4" /> Create Rule
        </Button>
      </div>

      <div className="grid gap-4">
        {rules.map((rule) => (
          <Card key={rule.id} className="bg-zinc-950 border-white/10 p-5">
            <div className="flex items-start justify-between">
              <div className="flex gap-4 items-start">
                <div className={`mt-1 p-2 rounded-lg ${rule.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-500/10 text-zinc-500'}`}>
                    {rule.status === 'active' ? <Activity size={18} /> : <Power size={18} />}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-white">{rule.name}</h3>
                    <Badge variant="outline" className={`uppercase text-[10px] tracking-wider px-2 py-0 h-5 ${rule.status === 'active' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-zinc-500/30 text-zinc-400 bg-zinc-500/10'}`}>
                        {rule.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 mt-4 text-sm">
                    <div>
                        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Condition</div>
                        <div className="text-zinc-200 font-mono text-xs p-1.5 bg-white/5 rounded border border-white/5 inline-block">{rule.condition}</div>
                    </div>
                    <div>
                        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Action</div>
                        <div className="text-blue-400 font-medium">{rule.action}</div>
                    </div>
                    <div>
                        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Target</div>
                        <div className="text-zinc-300">{rule.target}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white" title="Test Rule">
                    <Play className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-white" title="Edit">
                    <Settings2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-red-400" title="Delete">
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
