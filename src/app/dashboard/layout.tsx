import { DashboardSidebar } from "@/components/layout/dashboard-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-black">
      <DashboardSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-white/10 flex items-center px-8 bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-40 justify-between">
            <div className="flex items-center gap-4">
               <h1 className="text-lg font-semibold text-white">Environment: <span className="text-emerald-400 font-mono text-sm ml-2 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">PRODUCTION</span></h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-xs font-mono text-zinc-500">System Status: <span className="text-emerald-400 ml-1">Healthy</span></div>
            </div>
        </header>
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
