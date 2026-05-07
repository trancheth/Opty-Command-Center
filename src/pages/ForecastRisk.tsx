import { 
  BarChart3, 
  TrendingDown, 
  AlertTriangle, 
  Search, 
  Filter, 
  ChevronRight,
  ArrowRightCircle,
  AlertCircle,
  TrendingUp,
  ShieldAlert,
  MoveRight,
  Target
} from 'lucide-react';
import { Card, StatusPill, ConfidenceScore } from '../components/Layout';
import { MOCK_OPPORTUNITIES } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { cn } from '../lib/utils';

const PIE_DATA = [
  { name: 'Healthy', value: 240, color: '#10b981' },
  { name: 'At Risk', value: 84, color: '#f59e0b' },
  { name: 'High Risk', value: 42, color: '#ef4444' },
];

const INTEGRITY_DATA = [
  { group: 'North America', score: 94 },
  { group: 'EMEA', score: 82 },
  { group: 'APAC', score: 76 },
  { group: 'LATAM', score: 89 },
];

export default function ForecastRisk() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Forecast Risk Analysis</h1>
          <p className="text-slate-500 text-sm">Which forecast calls are unsafe? AI-driven inspection of commit accuracy.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md">
            Process Quarterly Audit
          </button>
        </div>
      </div>

      {/* Top Metrics: Exposure */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Q2 Commit Exposure', value: '$4.2M', sub: 'High risk detected', color: 'text-red-600' },
          { label: 'Forecast Gap', value: '$1.1M', sub: 'To quota', color: 'text-slate-900' },
          { label: 'Audit Override Rate', value: '14%', sub: 'Avg per manager', color: 'text-indigo-600' },
          { label: 'Pipeline Velocity', value: '42d', sub: 'Avg cycle time', color: 'text-slate-900' },
        ].map((m, idx) => (
          <Card key={idx} className="p-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
            <p className={cn("text-2xl font-black", m.color)}>{m.value}</p>
            <p className="text-[10px] text-slate-500 mt-1">{m.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Forecast Integrity Score */}
        <Card title="Forecast Integrity score" subtitle="By region and business unit" icon={ShieldAlert}>
          <div className="h-[200px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INTEGRITY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="group" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} width={100} />
                <Tooltip />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={12}>
                  {INTEGRITY_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 90 ? '#10b981' : entry.score > 80 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Slipping Deals Heatmap Placeholder */}
        <Card title="Slipping Deals Heatmap" subtitle="Pattern of close date pushes" icon={TrendingDown}>
           <div className="grid grid-cols-4 gap-2 mt-4">
              {[
                { label: '0 pushes', count: 142, color: 'bg-emerald-50 text-emerald-700' },
                { label: '1 push', count: 85, color: 'bg-emerald-50 text-emerald-700' },
                { label: '2 pushes', count: 42, color: 'bg-amber-50 text-amber-700' },
                { label: '3+ pushes', count: 18, color: 'bg-red-50 text-red-700' },
              ].map((b, idx) => (
                <div key={idx} className={cn("p-4 rounded-xl border flex flex-col items-center justify-center text-center", b.color)}>
                  <span className="text-lg font-bold">{b.count}</span>
                  <span className="text-[9px] font-bold uppercase whitespace-nowrap">{b.label}</span>
                </div>
              ))}
           </div>
           <div className="mt-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Exposure by slippage</p>
              <div className="flex h-2 w-full rounded-full overflow-hidden bg-slate-100">
                <div className="h-full bg-emerald-500 w-[60%]" />
                <div className="h-full bg-amber-500 w-[25%]" />
                <div className="h-full bg-red-500 w-[15%]" />
              </div>
           </div>
        </Card>

        {/* Risk Breakdown */}
        <Card title="Risk Infrastructure" subtitle="Primary blockers in pipeline" icon={PieChart}>
          <div className="h-[200px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]">
            {['No Next Step', 'Procurement', 'Legal', 'No Budget'].map((r, i) => (
               <div key={i} className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  {r}
               </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Commit Risk Table */}
      <Card title="Commit Risk Inspection" icon={Target}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-tighter">
                <th className="py-4">Opportunity</th>
                <th className="py-4">Rep</th>
                <th className="py-4">Commit Confidence</th>
                <th className="py-4">Detected Drift</th>
                <th className="py-4 text-right">AI Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_OPPORTUNITIES.map((opp, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 font-semibold text-slate-900">{opp.name}</td>
                  <td className="py-4 text-slate-500">{opp.rep}</td>
                  <td className="py-4">
                    <ConfidenceScore score={opp.confidence} />
                  </td>
                  <td className="py-4">
                    <span className={cn(
                      "text-xs font-bold",
                      opp.driftScore > 70 ? "text-red-500" : "text-amber-500"
                    )}>{opp.driftScore}% Variation</span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-[11px] font-bold">
                       <span className="text-slate-400 line-through">Commit</span>
                       <MoveRight className="w-3 h-3 text-slate-300" />
                       <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100">Best Case</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quarter End Exposure */}
      <Card className="bg-red-50 border-red-100">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-white rounded-xl shadow-sm border border-red-100">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
               </div>
               <div>
                  <h3 className="font-bold text-red-900 uppercase tracking-widest text-xs">Quarter-End Exposure Detected</h3>
                  <p className="text-sm text-red-700">$2.1M of commit pipeline has high probability of slippage due to unverified procurement timelines.</p>
               </div>
            </div>
            <button className="px-6 py-2 bg-red-600 text-white rounded-lg font-bold text-sm shadow-lg shadow-red-200">
               Direct Intervention Queue
            </button>
         </div>
      </Card>
    </div>
  );
}

