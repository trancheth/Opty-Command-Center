import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  Search,
  ExternalLink,
  ChevronRight,
  Filter,
  AlertCircle,
  ArrowRightLeft,
  SearchCode,
  ShieldAlert
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Card, StatusPill, ConfidenceScore } from '../components/Layout';
import { MOCK_OPPORTUNITIES } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const CHART_DATA = [
  { name: 'Week 1', risk: 12, baseline: 8 },
  { name: 'Week 2', risk: 15, baseline: 10 },
  { name: 'Week 3', risk: 10, baseline: 7 },
  { name: 'Week 4', risk: 18, baseline: 12 },
  { name: 'Week 5', risk: 22, baseline: 15 },
  { name: 'Week 6', risk: 14, baseline: 11 },
];

const CONFIDENCE_DATA = [
  { category: 'Commit', high: 85, med: 10, low: 5 },
  { category: 'Best Case', high: 45, med: 35, low: 20 },
  { category: 'Pipeline', high: 20, med: 40, low: 40 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Opty Command Center</h1>
          <p className="text-slate-500 text-sm">What changed today and where should leadership focus?</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <div className="h-4 w-px bg-slate-200 mx-1" />
          <p className="text-xs font-mono text-slate-400">SYNC: 2m ago</p>
        </div>
      </div>

      {/* Top Section: Metrics + Critical Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Forecast Accuracy', value: '92.1%', change: '+0.5%', up: true, icon: TrendingUp },
            { label: 'Opps Audited', value: '412', change: '+12%', up: true, icon: CheckCircle2 },
            { label: 'Stale Opps', value: '24', change: '-5', up: true, icon: Clock },
            { label: 'Quota Coverage', value: '1.4x', icon: ShieldAlert },
            { label: 'Forecast Risk', value: '18%', icon: AlertTriangle },
            { label: 'Pipeline Velocity', value: '12d', icon: TrendingUp },
          ].map((m, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex items-start justify-between">
                <div className="p-1.5 bg-slate-50 rounded-lg">
                  <m.icon className="w-4 h-4 text-slate-600" />
                </div>
                {m.change && (
                  <div className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded",
                    m.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                  )}>
                    {m.change}
                  </div>
                )}
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{m.label}</p>
                <p className="text-xl font-bold text-slate-900">{m.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card title="Critical Alerts" icon={AlertCircle} className="lg:col-span-1 border-red-100 bg-red-50/5">
          <div className="space-y-4 mt-2">
            {[
              { label: 'Commit deals missing next steps', value: '12', color: 'text-red-600' },
              { label: 'Deals likely slipping >30 days', value: '8', color: 'text-amber-600' },
              { label: 'No MEDDPICC evidence', value: '5', color: 'text-slate-600' },
              { label: 'Transcript vs SF stage misfit', value: '3', color: 'text-red-600' },
            ].map((alert, idx) => (
              <div key={idx} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                <span className="text-[11px] font-medium text-slate-600 group-hover:text-slate-900 leading-tight">{alert.label}</span>
                <span className={cn("text-xs font-black whitespace-nowrap ml-2", alert.color)}>{alert.value}</span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 bg-slate-900 text-white text-[10px] font-bold rounded-lg hover:bg-slate-800 transition-colors">
            Action All Alerts
          </button>
        </Card>
      </div>

      {/* Middle Grid: Movement & Risk Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Largest Forecast Movement" subtitle="Movement in commit amount and category" icon={ArrowRightLeft}>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-tighter">
                  <th className="text-left pb-2">Opportunity</th>
                  <th className="text-center pb-2">Old Forecast</th>
                  <th className="text-center pb-2">AI Suggest</th>
                  <th className="text-right pb-2">Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { name: 'Datadog Expansion', old: 'Commit', new: 'Best Case', delta: '-$120k', risk: true },
                  { name: 'Snowflake Platform', old: 'Best Case', new: 'Commit', delta: '+$80k', risk: false },
                  { name: 'MongoDB Security', old: 'Pipeline', new: 'Omitted', delta: '-$45k', risk: true },
                  { name: 'Ramp Integration', old: 'Best Case', new: 'Best Case', delta: '-$12k', risk: true },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-all group">
                    <td className="py-3 font-semibold text-slate-900">{row.name}</td>
                    <td className="py-3 text-center text-slate-500">{row.old}</td>
                    <td className="py-3 text-center font-bold text-indigo-600">{row.new}</td>
                    <td className={cn("py-3 text-right font-mono font-bold", row.risk ? "text-red-600" : "text-emerald-600")}>
                      {row.delta}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Risk Trend Chart" subtitle="Aggregate pipeline risk over 6 weeks" icon={TrendingDown}>
          <div className="h-[200px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 30]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="risk" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisk)" strokeWidth={2} name="Total Pipeline Risk" />
                <Area type="monotone" dataKey="baseline" stroke="#94a3b8" fill="none" strokeWidth={1} strokeDasharray="4 4" name="Baseline" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-2 font-medium italic">Risk points are calculated based on drift, transcript contradictions, and MEDDPICC gaps.</p>
        </Card>
      </div>

      {/* Accuracy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Pipeline by AI Confidence" subtitle="Forecast quality by category" icon={SearchCode}>
          <div className="h-[200px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CONFIDENCE_DATA} layout="vertical" stackOffset="expand">
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} width={80} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-white p-2 border border-slate-200 rounded shadow-sm text-[10px]">
                          {payload.map((p: any) => (
                            <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}%</p>
                          ))}
                        </div>
                      )
                    }
                    return null;
                  }}
                />
                <Bar dataKey="high" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={24} name="High Confidence" />
                <Bar dataKey="med" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} name="Medium Confidence" />
                <Bar dataKey="low" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} name="Weak Evidence" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2 justify-center">
            {['High', 'Med', 'Weak'].map((l, i) => (
              <div key={l} className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                <div className={cn("w-2 h-2 rounded-full", i === 0 ? 'bg-emerald-500' : i === 1 ? 'bg-amber-500' : 'bg-red-500')} />
                {l}
              </div>
            ))}
          </div>
        </Card>

        <Card title="Operational Quick-Links" icon={ExternalLink}>
           <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { label: 'Forecast Hygiene Review', path: '/hygiene', color: 'bg-indigo-50 text-indigo-700' },
                { label: 'Risk Heatmap', path: '/risk', color: 'bg-orange-50 text-orange-700' },
                { label: 'MEDDPICC Audit', path: '/settings', color: 'bg-emerald-50 text-emerald-700' },
                { label: 'Sync Status', path: '/settings', color: 'bg-slate-50 text-slate-700' },
              ].map((link, i) => (
                <Link 
                  key={i} 
                  to={link.path}
                  className={cn("p-4 rounded-xl text-xs font-bold text-center transition-all hover:scale-[1.02] active:scale-[0.98]", link.color)}
                >
                  {link.label}
                </Link>
              ))}
           </div>
        </Card>
      </div>

      {/* Inspection Queue */}
      <Card title="High-Risk Deals Needing Inspection" icon={Filter}>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500 font-medium">
                <th className="py-4 px-2">Opportunity</th>
                <th className="py-4 px-2">Rep</th>
                <th className="py-4 px-2">Risk Factor</th>
                <th className="py-4 px-2">Drift Score</th>
                <th className="py-4 px-2">Confidence</th>
                <th className="py-4 px-2">Status</th>
                <th className="py-4 px-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_OPPORTUNITIES.map((opp) => (
                <tr key={opp.id} className="group hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-2">
                    <div>
                      <p className="font-semibold text-slate-900 leading-none mb-1">{opp.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono tracking-tight">{opp.account} • ${opp.amount.toLocaleString()}</p>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-slate-600">{opp.rep}</td>
                  <td className="py-4 px-2">
                    <div className="flex flex-wrap gap-1">
                      {opp.risks.slice(0, 2).map((r, i) => (
                        <span key={i} className="px-1.5 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded border border-red-100 italic">
                          {r.title}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-2 font-mono">
                    <div className={cn(
                      "text-xs font-bold",
                      opp.driftScore > 70 ? "text-red-600" : opp.driftScore > 30 ? "text-amber-600" : "text-emerald-600"
                    )}>
                      {opp.driftScore} %
                    </div>
                  </td>
                  <td className="py-4 px-2"><ConfidenceScore score={opp.confidence} /></td>
                  <td className="py-4 px-2"><StatusPill status={opp.status} /></td>
                  <td className="py-4 px-2 text-right">
                    <Link to={`/audits/${opp.id}`} className="px-3 py-1 text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-bold transition-all inline-flex items-center gap-1">
                      Inspect
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

