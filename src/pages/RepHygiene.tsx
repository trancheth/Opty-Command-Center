import { 
  Users, 
  Search, 
  Filter, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp,
  Clock,
  History,
  MessageSquare,
  BarChart2,
  Trophy,
  Award,
  Minus,
  Sparkles
} from 'lucide-react';
import { Card, StatusPill, ConfidenceScore } from '../components/Layout';
import { HYGIENE_DATA } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '../lib/utils';

const HYGIENE_TREND = [
  { day: 'Mon', score: 72 },
  { day: 'Tue', score: 75 },
  { day: 'Wed', score: 74 },
  { day: 'Thu', score: 78 },
  { day: 'Fri', score: 82 },
  { day: 'Sat', score: 81 },
  { day: 'Sun', score: 84 },
];

export default function RepHygiene() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Rep Hygiene & Process</h1>
          <p className="text-slate-500 text-sm">Who keeps Salesforce clean and forecastable? Behavioral analytics across the sales org.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">
            <History className="w-4 h-4" />
            Historical Trends
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <p className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Q2 BEHAVIORAL AUDIT</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hygiene Leaderboard */}
        <Card title="Rep Discipline Leaderboard" subtitle="Top performers by CRM freshness" icon={Trophy} className="lg:col-span-2">
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-tighter">
                  <th className="pb-3 px-2">Rep</th>
                  <th className="pb-3 px-2 text-center">Hygiene Score</th>
                  <th className="pb-3 px-2 text-center">Update Lag</th>
                  <th className="pb-3 px-2 text-center">Push Freq.</th>
                  <th className="pb-3 px-2 text-right">Missing Fields</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {HYGIENE_DATA.sort((a, b) => b.score - a.score).map((rep, idx) => (
                  <tr key={idx} className="group hover:bg-slate-50 transition-all">
                    <td className="py-4 px-2">
                       <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-6 h-6 rounded-lg flex items-center justify-center font-bold text-[10px] border",
                            idx === 0 ? "bg-amber-100 border-amber-200 text-amber-700 shadow-sm" : 
                            idx === 1 ? "bg-slate-100 border-slate-200 text-slate-700" :
                            idx === 2 ? "bg-orange-50 border-orange-100 text-orange-700" : "bg-white text-slate-400 border-slate-100"
                          )}>
                             {idx + 1}
                          </div>
                          <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{rep.rep}</p>
                       </div>
                    </td>
                    <td className="py-4 px-2 text-center">
                       <div className="flex items-center justify-center gap-2">
                          <div className="flex-1 max-w-[60px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                             <div className={cn(
                                "h-full rounded-full",
                                rep.score > 85 ? "bg-emerald-500" : rep.score > 70 ? "bg-amber-500" : "bg-red-500"
                             )} style={{ width: `${rep.score}%` }} />
                          </div>
                          <span className="font-black text-slate-700">{rep.score}%</span>
                       </div>
                    </td>
                    <td className="py-4 px-2 text-center font-mono font-medium text-slate-600">{rep.updateLag}</td>
                    <td className="py-4 px-2 text-center">
                       <span className={cn(
                         "px-2 py-0.5 rounded font-bold text-[10px]",
                         rep.pushFreq > 5 ? "bg-red-50 text-red-600" : "bg-slate-50 text-slate-600"
                       )}>{rep.pushFreq}x</span>
                    </td>
                    <td className="py-4 px-2 text-right">
                       <span className={cn(
                         "font-bold",
                         rep.missingMeddpicc > 3 ? "text-red-500" : "text-slate-400"
                       )}>{rep.missingMeddpicc}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Global Hygiene Trend */}
        <Card title="Hygiene score Trend" subtitle="Daily aggregate performance" icon={BarChart2}>
           <div className="h-[200px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={HYGIENE_TREND}>
                  <defs>
                    <linearGradient id="colorHygiene" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis hide domain={[60, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" fillOpacity={1} fill="url(#colorHygiene)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
           </div>
           <div className="mt-8 space-y-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Common behavioral failures</p>
              {[
                { label: 'Stale opportunities (>14d)', count: 24, color: 'text-red-500' },
                { label: 'Generic forecast comments', count: 18, color: 'text-amber-500' },
                { label: 'Missing next-step evidence', count: 42, color: 'text-slate-600' },
              ].map((f, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                   <span className="text-slate-600 font-medium">{f.label}</span>
                   <span className={cn("font-black", f.color)}>{f.count}</span>
                </div>
              ))}
           </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {/* AI Coaching Panel */}
         <Card title="AI Coaching Insights" icon={Sparkles} className="bg-indigo-600 border-none text-white shadow-xl lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
               {[
                 { rep: "Sarah Jenkins", insight: "Consistently commits deals before procurement begins. High risk of end-of-quarter push." },
                 { rep: "Elena Rodriguez", insight: "Update lag is impacting forecast visibility in NA-Mid. Suggest automated reminders." },
                 { rep: "David Wu", insight: "Transcript/SF mismatch rate up 12% this month. Large delta in pricing mentions." },
                 { rep: "Jessica Knight", insight: "Industry benchmark leader in MEDDPICC completion. Promote her workflow to team." },
               ].map((c, i) => (
                 <div key={i} className="p-4 bg-white/10 rounded-xl border border-white/10 flex gap-3">
                    <div className="p-2 bg-white/10 rounded-lg h-fit">
                       <MessageSquare className="w-4 h-4 text-white" />
                    </div>
                    <div>
                       <p className="text-xs font-black text-indigo-300 uppercase tracking-tighter mb-1">{c.rep}</p>
                       <p className="text-xs text-white leading-relaxed">{c.insight}</p>
                    </div>
                 </div>
               ))}
            </div>
         </Card>

         <Card title="Recognition & Rewards" icon={Award}>
           <div className="space-y-4 text-center py-4">
              <div className="flex justify-center -space-x-3">
                 <div className="w-12 h-12 rounded-full border-4 border-white bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 shadow-sm">MK</div>
                 <div className="w-12 h-12 rounded-full border-4 border-white bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md">JK</div>
                 <div className="w-12 h-12 rounded-full border-4 border-white bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 shadow-sm">ER</div>
              </div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Discipline Champ</h3>
              <p className="text-xs text-slate-500">Michael Chen maintained 94% hygiene and 91% accuracy for 4 consecutive weeks.</p>
              <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors">
                 Send Recognition in Slack
              </button>
           </div>
         </Card>
      </div>
    </div>
  );
}

