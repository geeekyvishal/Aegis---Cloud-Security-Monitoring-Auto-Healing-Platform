"use client"

import { MetricsTimeline } from "@/components/charts/metrics-timeline"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Cpu, HardDrive, MemoryStick, ShieldAlert, Wifi } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Command Center</h2>
          <p className="text-sm text-zinc-400">Real-time overview of your infrastructure health.</p>
        </div>
        <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-medium text-emerald-500">Live Updates Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="CPU Usage" value="42%" icon={<Cpu size={20} className="text-blue-400" />} trend="+2.4%" status="normal" />
        <MetricCard title="Memory" value="14.2 GB" icon={<MemoryStick size={20} className="text-cyan-400" />} trend="-0.8%" status="normal" subtext="of 32 GB total" />
        <MetricCard title="Disk I/O" value="120 MB/s" icon={<HardDrive size={20} className="text-zinc-400" />} trend="+15%" status="normal" />
        <MetricCard title="Active Incidents" value="2" icon={<ShieldAlert size={20} className="text-amber-400" />} trend="Requires attention" status="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">

            <Card className="bg-zinc-950 border-white/10 p-6 min-h-[350px]">
                <h3 className="text-lg font-medium text-white mb-4">System Metrics Timeline</h3>
                <MetricsTimeline />
            </Card>

            <Card className="bg-zinc-950 border-white/10 p-6">
                <h3 className="text-lg font-medium text-white mb-4">Recent Auto-Heal Actions</h3>
                <div className="space-y-4">
                    <HealActionItem time="2 mins ago" action="Restarted container 'auth-service-pod-xyz'" status="success" />
                    <HealActionItem time="15 mins ago" action="Blocked IP 192.168.1.104 (Brute Force Detection)" status="success" />
                    <HealActionItem time="1 hour ago" action="Scaled up 'api-gateway' replicas to 5" status="success" />
                </div>
            </Card>
        </div>

        <div className="space-y-6">
            <Card className="bg-zinc-950 border-white/10 p-6">
                <h3 className="text-lg font-medium text-white mb-4">Service Health</h3>
                <div className="space-y-4">
                    <ServiceHealth name="API Gateway" status="online" latency="45ms" />
                    <ServiceHealth name="Auth Service" status="online" latency="120ms" />
                    <ServiceHealth name="Database (Primary)" status="degraded" latency="450ms" />
                    <ServiceHealth name="Redis Cache" status="online" latency="5ms" />
                    <ServiceHealth name="Worker Node 1" status="offline" latency="--" />
                </div>
            </Card>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ title, value, icon, trend, status, subtext }: any) {
    return (
        <Card className="bg-zinc-950 border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-zinc-400">{title}</span>
                <div className="p-2 bg-white/5 rounded-md border border-white/5">
                    {icon}
                </div>
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold text-white">{value}</span>
                <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${status === 'warning' ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {trend}
                    </span>
                    {subtext && <span className="text-xs text-zinc-500">{subtext}</span>}
                </div>
            </div>
        </Card>
    )
}

function ServiceHealth({ name, status, latency }: any) {
    const statusColors = {
        online: "bg-emerald-500",
        degraded: "bg-amber-500",
        offline: "bg-red-500"
    }
    
    return (
        <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
            <div className="flex items-center gap-3">
                <div className={`h-2.5 w-2.5 rounded-full ${statusColors[status as keyof typeof statusColors]}`}></div>
                <span className="text-sm font-medium text-zinc-200">{name}</span>
            </div>
            <span className="text-xs font-mono text-zinc-500">{latency}</span>
        </div>
    )
}

function HealActionItem({ time, action, status }: any) {
    return (
        <div className="flex gap-4 items-start">
            <div className="mt-1">
                <Activity size={16} className="text-blue-400" />
            </div>
            <div className="flex flex-col gap-1">
                <p className="text-sm text-zinc-200 leading-snug">{action}</p>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500 font-mono">{time}</span>
                    <Badge variant="outline" className="text-[10px] uppercase border-emerald-500/30 text-emerald-400 bg-emerald-500/10 px-1 py-0 h-4">Success</Badge>
                </div>
            </div>
        </div>
    )
}
