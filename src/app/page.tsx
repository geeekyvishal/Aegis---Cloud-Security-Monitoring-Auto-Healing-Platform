"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Shield, Activity, RefreshCw, Server, Zap, Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white selection:bg-blue-500/30 overflow-hidden">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-500" />
            <span className="text-xl font-bold tracking-tight">Aegis</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#architecture" className="hover:text-white transition-colors">Architecture</Link>
            <Link href="#metrics" className="hover:text-white transition-colors">Metrics</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-white transition-colors text-zinc-400">
              Sign In
            </Link>
            <Link href="/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white border-0">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black"></div>
          <div className="container mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="border-blue-500/30 text-blue-400 mb-6 px-4 py-1.5 rounded-full bg-blue-500/10">
                v2.0 is now live
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                Secure. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Observe.</span> Recover.
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Production-grade infrastructure monitoring and incident response platform. 
                Detect anomalies, visualize metrics in real-time, and automate self-healing workflows.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button size="lg" className="h-14 px-8 text-lg bg-white text-black hover:bg-zinc-200 w-full sm:w-auto font-semibold">
                    Launch Command Center <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 hover:bg-white/5 w-full sm:w-auto">
                    View Documentation
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Hero Image/Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="container mx-auto max-w-6xl mt-20 relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl blur opacity-20"></div>
            <div className="relative rounded-xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-2 shadow-2xl overflow-hidden aspect-[16/9] flex items-center justify-center">
                {/* Mockup Placeholder - Real dashboard image would go here */}
                <div className="w-full h-full border border-white/5 rounded-lg bg-black flex flex-col relative overflow-hidden">
                    {/* Fake Header */}
                    <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="h-6 w-48 bg-white/5 rounded-md mx-auto"></div>
                    </div>
                    {/* Fake Content */}
                    <div className="flex-1 p-6 grid grid-cols-4 gap-4">
                        <div className="col-span-1 flex flex-col gap-4">
                            <div className="h-24 bg-white/5 rounded-lg border border-white/5"></div>
                            <div className="h-24 bg-white/5 rounded-lg border border-white/5"></div>
                            <div className="flex-1 bg-white/5 rounded-lg border border-white/5"></div>
                        </div>
                        <div className="col-span-3 flex flex-col gap-4">
                            <div className="h-64 bg-gradient-to-b from-blue-500/10 to-transparent rounded-lg border border-white/5 relative overflow-hidden">
                                {/* Fake Chart Line */}
                                <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <path d="M0,100 L0,50 Q25,30 50,60 T100,40 L100,100 Z" fill="rgba(59, 130, 246, 0.2)" />
                                    <path d="M0,50 Q25,30 50,60 T100,40" fill="none" stroke="rgba(59, 130, 246, 0.8)" strokeWidth="2" />
                                </svg>
                            </div>
                            <div className="flex-1 grid grid-cols-2 gap-4">
                                <div className="bg-white/5 rounded-lg border border-white/5"></div>
                                <div className="bg-white/5 rounded-lg border border-white/5"></div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-black border-y border-white/5">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Enterprise-Grade Reliability</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">Everything you need to monitor, secure, and maintain complex cloud environments at scale.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Activity className="h-6 w-6 text-blue-400" />}
                title="Real-Time Observability"
                description="Sub-second metrics collection and visualization. Track CPU, Memory, Disk, and Network traffic with dynamic charts."
              />
              <FeatureCard 
                icon={<Shield className="h-6 w-6 text-cyan-400" />}
                title="Security Monitoring"
                description="Detect suspicious behavior instantly. Log failed auth attempts, rate limit abuse, and simulate port scan detection."
              />
              <FeatureCard 
                icon={<RefreshCw className="h-6 w-6 text-green-400" />}
                title="Automated Self-Healing"
                description="Configure trigger rules to automatically restart crashed containers, scale services, and block malicious IPs."
              />
            </div>
          </div>
        </section>

        {/* Architecture/Stats */}
        <section id="architecture" className="py-24 relative overflow-hidden">
           <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent -z-10"></div>
           <div className="container mx-auto px-4 max-w-6xl">
             <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for scale and speed.</h2>
                    <p className="text-zinc-400 mb-8 text-lg leading-relaxed">
                        Aegis uses a lightweight agent architecture to collect metrics without impacting your service performance. 
                        The event-driven auto-healing engine responds to incidents in milliseconds.
                    </p>
                    <ul className="space-y-4">
                        <ListItem icon={<Zap />} text="High-throughput metrics ingestion pipeline" />
                        <ListItem icon={<Server />} text="Distributed container monitoring support" />
                        <ListItem icon={<Lock />} text="End-to-end encrypted audit logging" />
                    </ul>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                    <StatCard number="99.99%" label="Uptime Guaranteed" />
                    <StatCard number="<50ms" label="Alert Latency" />
                    <StatCard number="10k+" label="Events / Second" />
                    <StatCard number="Zero" label="Manual Interventions" />
                </div>
             </div>
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black pt-16 pb-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
                <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-blue-500" />
                    <span className="text-lg font-bold">Aegis Platform</span>
                </div>
                <p className="text-sm text-zinc-500 max-w-xs">
                    Advanced cloud security monitoring and automated incident remediation for modern infrastructure.
                </p>
            </div>
            <div>
                <h3 className="font-semibold mb-4 text-white">Product</h3>
                <ul className="space-y-2 text-sm text-zinc-500">
                    <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Integrations</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Changelog</Link></li>
                </ul>
            </div>
            <div>
                <h3 className="font-semibold mb-4 text-white">Company</h3>
                <ul className="space-y-2 text-sm text-zinc-500">
                    <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                    <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
            <p>© {new Date().getFullYear()} Aegis Cloud Security. All rights reserved.</p>
            <div className="flex gap-4">
                <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <Card className="bg-zinc-900/50 border-white/5 p-6 hover:bg-zinc-900/80 transition-colors">
            <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
            <p className="text-zinc-400 leading-relaxed">{description}</p>
        </Card>
    )
}

function ListItem({ icon, text }: { icon: React.ReactNode, text: string }) {
    return (
        <li className="flex items-center gap-3 text-zinc-300">
            <div className="text-blue-500">{icon}</div>
            <span>{text}</span>
        </li>
    )
}

function StatCard({ number, label }: { number: string, label: string }) {
    return (
        <Card className="bg-zinc-900/30 border-white/5 p-6 flex flex-col items-center justify-center text-center hover:border-white/10 transition-colors">
            <div className="text-3xl font-bold text-white mb-1">{number}</div>
            <div className="text-sm text-zinc-500 font-medium">{label}</div>
        </Card>
    )
}
