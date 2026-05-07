import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Database, 
  Cloud, 
  Check, 
  AlertCircle, 
  TrendingDown, 
  ArrowRight,
  Sparkles,
  MessageSquare,
  ShieldCheck,
  Calendar,
  DollarSign,
  Undo2,
  RefreshCcw,
  Plus
} from 'lucide-react';
import { Card, StatusPill } from '../components/Layout';
import { MOCK_OPPORTUNITIES } from '../types';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function AuditReport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const opp = MOCK_OPPORTUNITIES.find(o => o.id === id);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncComplete, setSyncComplete] = useState(false);

  if (!opp) return <div className="p-12 text-center text-slate-500">Report not found</div>;

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncComplete(true);
    }, 2000);
  };

  const syncFields = [
    { label: 'Forecast Category', current: opp.forecastCategory, suggested: opp.suggestedForecastCategory || 'Likely', icon: RefreshCcw },
    { label: 'Stage', current: opp.stage, suggested: opp.suggestedStage || 'Technical Selection', icon: TrendingDown },
    { label: 'Close Date', current: opp.closeDate, suggested: opp.suggestedCloseDate || '2024-06-30', icon: Calendar },
    { label: 'Amount', current: `$${opp.amount.toLocaleString()}`, suggested: opp.amount > 50000 ? `$${(opp.amount * 0.9).toLocaleString()}` : null, icon: DollarSign },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/audits')}
            className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all shadow-sm"
          >
            <ChevronLeft className="w-4 h-4 text-slate-600" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Audit Report: {opp.name}</h1>
              <StatusPill status={opp.status} />
            </div>
            <p className="text-slate-500 text-sm">Post-audit analysis for {opp.account} • {opp.rep}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSync}
            disabled={isSyncing || syncComplete}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg flex items-center gap-2",
              syncComplete 
                ? "bg-emerald-500 text-white cursor-default" 
                : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 disabled:opacity-50"
            )}
          >
            {isSyncing ? (
              <RefreshCcw className="w-4 h-4 animate-spin" />
            ) : syncComplete ? (
              <Check className="w-4 h-4" />
            ) : (
              <Cloud className="w-4 h-4" />
            )}
            {isSyncing ? 'Syncing to Salesforce...' : syncComplete ? 'Salesforce Updated' : 'Update Salesforce'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* AI Reasoning Card */}
          <Card className="bg-slate-900 border-none text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-1000">
              <Sparkles className="w-32 h-32" />
            </div>
            <div className="relative p-6 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-black uppercase tracking-[0.2em]">Audit Intelligence</span>
              </div>
              <h3 className="text-xl font-bold leading-tight">Recommended Forecast Correction</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                Analysis of the Gong transcript from May 20th reveals procurement bottleneck. 
                The champion confirmed budget is finalized but legal queue is currently 14 days behind. 
                Move to <span className="text-white font-bold underline decoration-indigo-500">Likely</span> and push close date to June 30th to align with technical validation completion.
              </p>
            </div>
          </Card>

          {/* Sync Comparison Table */}
          <Card title="Salesforce Sync Preview" subtitle="Review changes before pushing to CRM" icon={RefreshCcw}>
             <div className="divide-y divide-slate-50 mt-4">
                {syncFields.map((field, idx) => (
                  <div key={idx} className="py-4 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                        <field.icon className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{field.label}</p>
                        <p className="text-sm font-bold text-slate-400 italic line-through">{field.current}</p>
                      </div>
                    </div>
                    {field.suggested && (
                      <div className="flex items-center gap-4">
                        <ArrowRight className="w-4 h-4 text-indigo-300 group-hover:translate-x-1 transition-transform" />
                        <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl text-right">
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Recommended</p>
                          <p className="text-sm font-black text-indigo-600">{field.suggested}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
             </div>
          </Card>
          
          <Card title="Forecast Note Update" icon={MessageSquare}>
             <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Suggested Manager Comment</p>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-600 italic leading-relaxed">
                   "{opp.suggestedForecastComments}"
                </div>
                <div className="flex justify-end gap-3">
                   <button className="text-xs font-bold text-slate-500 hover:text-slate-700">Edit Comment</button>
                   <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-indigo-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                     <Plus className="w-3 h-3" /> Append to Salesforce
                   </button>
                </div>
             </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Audit Status" icon={AlertCircle}>
            <div className="space-y-6 text-center py-4">
               <div>
                  <div className="text-4xl font-black text-slate-900">{opp.driftScore}</div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Audit Risk Score</p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-red-600">
                     <p className="text-[10px] font-black uppercase">Vulnerabilities</p>
                     <p className="text-lg font-black">{opp.risks.length}</p>
                  </div>
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-600">
                     <p className="text-[10px] font-black uppercase">Confidence</p>
                     <p className="text-lg font-black">94%</p>
                  </div>
               </div>
            </div>
          </Card>

          <Card title="Buying Signals" icon={TrendingDown}>
            <div className="space-y-4">
               {['Budget Confirmed', 'Metric Realized', 'Champion Identified', 'Legal Notified'].map((signal, i) => (
                 <div key={i} className="flex items-center justify-between group">
                    <span className="text-xs font-medium text-slate-600">{signal}</span>
                    <div className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center transition-colors",
                      i < 3 ? "bg-emerald-500" : "bg-slate-200"
                    )}>
                      {i < 3 && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                 </div>
               ))}
            </div>
          </Card>

          <button 
            onClick={() => navigate('/audits')}
            className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-bold hover:border-slate-300 hover:text-slate-500 transition-all flex items-center justify-center gap-2"
          >
            <Undo2 className="w-4 h-4" /> Back to History
          </button>
        </div>
      </div>

      <AnimatePresence>
        {syncComplete && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-10 right-10 z-[150]"
          >
            <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Cloud className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold">Successfully Synchronized</p>
                <p className="text-xs text-slate-400">Salesforce record updated with AI recommendations.</p>
              </div>
              <button onClick={() => setSyncComplete(false)} className="p-2 hover:bg-white/10 rounded-lg">
                <Check className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
