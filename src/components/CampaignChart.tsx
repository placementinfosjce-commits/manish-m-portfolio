import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useReducedMotion } from 'motion/react'

export default function CampaignChart({ data }: { data: { stage: string; total: number }[] }) {
  const reduced = useReducedMotion()
  return <div className="campaign-chart" aria-hidden="true">
    <ResponsiveContainer width="100%" height={235}>
      <BarChart data={data} margin={{ left: 3, right: 12, bottom: 36, top: 16 }}>
        <CartesianGrid vertical={false} stroke="#263453" strokeDasharray="3 7" />
        <XAxis dataKey="stage" interval={0} tickLine={false} axisLine={false} tick={{ fill: '#a8b5cb', fontSize: 10 }} angle={-18} textAnchor="end" />
        <YAxis width={47} tickLine={false} axisLine={false} tick={{ fill: '#a8b5cb', fontSize: 10 }} tickFormatter={value => Intl.NumberFormat('en', { notation: 'compact' }).format(value)} />
        <Tooltip cursor={{ fill: '#1b2b4b' }} contentStyle={{ backgroundColor: '#0d172b', borderColor: '#3a5480', color: '#fff' }} itemStyle={{ color: '#a6d0ff' }} formatter={value => Number(value).toLocaleString('en-IN')} />
        <Bar dataKey="total" name="Campaign count" fill="#568eff" radius={[5, 5, 0, 0]} maxBarSize={56} isAnimationActive={!reduced} animationDuration={500} />
      </BarChart>
    </ResponsiveContainer>
  </div>
}
