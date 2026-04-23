"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { time: '10:00', cpu: 45, memory: 60, network: 30 },
  { time: '10:05', cpu: 52, memory: 62, network: 45 },
  { time: '10:10', cpu: 85, memory: 65, network: 80 },
  { time: '10:15', cpu: 42, memory: 63, network: 25 },
  { time: '10:20', cpu: 38, memory: 61, network: 20 },
  { time: '10:25', cpu: 40, memory: 62, network: 22 },
  { time: '10:30', cpu: 65, memory: 75, network: 55 },
]

export function MetricsTimeline() {
  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#666" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            dy={10}
          />
          <YAxis 
            stroke="#666" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff', borderRadius: '8px' }}
            itemStyle={{ color: '#fff' }}
          />
          <Line 
            type="monotone" 
            dataKey="cpu" 
            stroke="#3b82f6" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0, fill: '#3b82f6' }}
            name="CPU Usage"
          />
          <Line 
            type="monotone" 
            dataKey="memory" 
            stroke="#06b6d4" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0, fill: '#06b6d4' }}
            name="Memory"
          />
          <Line 
            type="monotone" 
            dataKey="network" 
            stroke="#8b5cf6" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0, fill: '#8b5cf6' }}
            name="Network"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
