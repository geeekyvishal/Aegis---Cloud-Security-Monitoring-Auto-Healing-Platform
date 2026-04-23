import { NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET() {
  try {
    const incidents = await prisma.incident.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    })
    return NextResponse.json(incidents)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch incidents' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json()
    const incident = await prisma.incident.create({
      data: {
        title: json.title,
        severity: json.severity,
        source: json.source,
        notes: json.notes,
        owner: json.owner
      }
    })
    
    // Log to audit
    await prisma.auditLog.create({
        data: {
            actor: json.owner || 'System',
            action: 'Created Incident',
            metadata: JSON.stringify({ incidentId: incident.id, title: incident.title })
        }
    })
    
    return NextResponse.json(incident)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create incident' }, { status: 500 })
  }
}
