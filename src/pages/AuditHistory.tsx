import { 
  Search, 
  Filter, 
  ChevronRight, 
  Calendar, 
  Clock, 
  ShieldCheck,
  ArrowUpRight,
  FileText
} from 'lucide-react';
import { Card, StatusPill } from '../components/Layout';
import { MOCK_OPPORTUNITIES } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function AuditHistory() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Audit History</h1>
          <p className="text-slate-500 text-sm">Review historical AI audits and Salesforce sync status.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-md">
          New Pipeline Audit
        </button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search audits by opportunity or rep..." 
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-tighter">
                <th className="py-4 px-6">Opportunity</th>
                <th className="py-4 px-6">Audit Date</th>
                <th className="py-4 px-6 text-center">Drift Score</th>
                <th className="py-4 px-6 text-center">Sync Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_OPPORTUNITIES.map((opp, idx) => (
                <tr key={idx} className="group hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{opp.name}</span>
                      <span className="text-[10px] font-medium text-slate-500">{opp.account} • {opp.rep}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-xs">{opp.lastAudit}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="inline-flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        opp.driftScore > 70 ? "bg-red-500" : opp.driftScore > 30 ? "bg-amber-500" : "bg-emerald-500"
                      )} />
                      <span className="font-bold text-slate-700">{opp.driftScore}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                      idx % 3 === 0 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                    )}>
                      {idx % 3 === 0 ? "Synced" : "Pending Sync"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Link 
                      to={`/audits/${opp.id}`}
                      className="inline-flex items-center gap-1 text-indigo-600 font-bold hover:text-indigo-700"
                    >
                      View Report <ChevronRight className="w-4 h-4" />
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
