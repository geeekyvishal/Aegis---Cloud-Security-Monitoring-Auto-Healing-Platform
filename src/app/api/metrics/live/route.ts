import { NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET() {
  try {
    // Return mock data for now, ideally we'd query Prometheus here or our DB
    const metrics = {
      cpu: { value: 42, trend: "+2.4%" },
      memory: { value: 14.2, total: 32, trend: "-0.8%" },
      diskIo: { value: 120, trend: "+15%" },
      activeIncidents: await prisma.incident.count({ where: { status: { in: ['OPEN', 'INVESTIGATING'] } } }),
      services: [
        { name: "API Gateway", status: "online", latency: "45ms" },
        { name: "Auth Service", status: "online", latency: "120ms" },
        { name: "Database (Primary)", status: "degraded", latency: "450ms" },
      ]
    }
    
    return NextResponse.json(metrics)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch metrics' }, { status: 500 })
  }
}
