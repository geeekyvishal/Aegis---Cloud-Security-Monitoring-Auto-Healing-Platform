import Link from "next/link"
import { Shield, LayoutDashboard, AlertTriangle, Activity, RefreshCw, ClipboardList, Settings, LogOut } from "lucide-react"

export function DashboardSidebar() {
  return (
    <div className="w-64 border-r border-white/10 bg-zinc-950 flex flex-col h-screen fixed left-0 top-0">
      <div className="h-16 border-b border-white/10 flex items-center px-6 gap-3">
        <Shield className="h-6 w-6 text-blue-500" />
        <span className="text-xl font-bold tracking-tight text-white">Aegis</span>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-2">Core</div>
        <NavItem href="/dashboard" icon={<LayoutDashboard size={18} />} label="Command Center" />
        <NavItem href="/dashboard/security" icon={<Shield size={18} />} label="Security Events" />
        <NavItem href="/dashboard/incidents" icon={<AlertTriangle size={18} />} label="Incident Management" />
        
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-6 mb-2 px-2">Automation</div>
        <NavItem href="/dashboard/alerts" icon={<Activity size={18} />} label="Alerts Engine" />
        <NavItem href="/dashboard/auto-heal" icon={<RefreshCw size={18} />} label="Auto-Healing Logs" />
        
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-6 mb-2 px-2">System</div>
        <NavItem href="/dashboard/audit" icon={<ClipboardList size={18} />} label="Audit Logs" />
        <NavItem href="/dashboard/settings" icon={<Settings size={18} />} label="Settings" />
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-3 rounded-md hover:bg-white/5 cursor-pointer text-zinc-400 hover:text-white transition-colors">
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white leading-none">Admin User</span>
            <span className="text-xs mt-1">admin@aegis.local</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItem({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  // Simple active state check could be added here
  return (
    <Link href={href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all">
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </Link>
  )
}
