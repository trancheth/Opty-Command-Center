import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Search, 
  MessageSquare, 
  Check, 
  Calendar, 
  User, 
  ChevronRight,
  Database,
  SearchCode,
  Sparkles
} from 'lucide-react';
import { MOCK_OPPORTUNITIES, MOCK_CALLS, Opportunity, Call } from '../types';
import { cn } from '../lib/utils';

interface NewAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartAudit: (opportunityId: string, callIds: string[]) => void;
}

export default function NewAuditModal({ isOpen, onClose, onStartAudit }: NewAuditModalProps) {
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);
  const [selectedCallIds, setSelectedCallIds] = useState<string[]>([]);
  const [oppSearch, setOppSearch] = useState('');
  const [callSearch, setCallSearch] = useState('');

  const filteredOpps = useMemo(() => {
    return MOCK_OPPORTUNITIES.filter(o => 
      o.name.toLowerCase().includes(oppSearch.toLowerCase()) || 
      o.account.toLowerCase().includes(oppSearch.toLowerCase())
    );
  }, [oppSearch]);

  const filteredCalls = useMemo(() => {
    // Optionally filter calls based on selected opportunity account if desired, 
    // but the user just said "allow me to multi select the calls... and the correlating opportunity record"
    let calls = MOCK_CALLS.filter(c => 
      c.title.toLowerCase().includes(callSearch.toLowerCase()) || 
      c.rep.toLowerCase().includes(callSearch.toLowerCase())
    );
    
    // Auto-filter calls to match the selected opportunity's account if one is selected
    if (selectedOppId) {
      const selectedOpp = MOCK_OPPORTUNITIES.find(o => o.id === selectedOppId);
      if (selectedOpp) {
        calls = calls.filter(c => c.account === selectedOpp.account);
      }
    }
    
    return calls;
  }, [callSearch, selectedOppId]);

  const toggleCall = (id: string) => {
    setSelectedCallIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleStart = () => {
    if (selectedOppId && selectedCallIds.length > 0) {
      onStartAudit(selectedOppId, selectedCallIds);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[600px]"
      >
        {/* Left Side: Opportunity Selection */}
        <div className="w-full md:w-1/2 border-r border-slate-100 flex flex-col bg-slate-50/50">
          <div className="p-6 border-b border-slate-100 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-600" />
                1. Select Opportunity
              </h3>
              <button onClick={onClose} className="md:hidden p-2 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search CRM..." 
                className="w-full bg-slate-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={oppSearch}
                onChange={(e) => setOppSearch(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredOpps.map(opp => (
              <button
                key={opp.id}
                onClick={() => setSelectedOppId(opp.id)}
                className={cn(
                  "w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between group",
                  selectedOppId === opp.id 
                    ? "bg-indigo-600 border-indigo-600 shadow-md shadow-indigo-100" 
                    : "bg-white border-slate-100 hover:border-indigo-200"
                )}
              >
                <div>
                  <p className={cn("text-xs font-black uppercase tracking-tighter", selectedOppId === opp.id ? "text-indigo-200" : "text-slate-400")}>
                    {opp.account}
                  </p>
                  <p className={cn("text-sm font-bold", selectedOppId === opp.id ? "text-white" : "text-slate-900")}>
                    {opp.name}
                  </p>
                </div>
                {selectedOppId === opp.id ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Call Selection */}
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              2. Select Gong Calls
            </h3>
            <button onClick={onClose} className="hidden md:block p-2 text-slate-400 hover:text-slate-600">
               <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-4 bg-slate-50 border-b border-slate-100">
            <div className="relative">
              <SearchCode className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search transcripts..." 
                className="w-full bg-white border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                value={callSearch}
                onChange={(e) => setCallSearch(e.target.value)}
              />
            </div>
            {selectedOppId && (
              <p className="text-[10px] font-bold text-indigo-600 mt-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Filtered by {MOCK_OPPORTUNITIES.find(o => o.id === selectedOppId)?.account}
              </p>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredCalls.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                  <MessageSquare className="w-12 h-12 mb-4 opacity-10" />
                  <p className="text-sm font-medium">No calls found for this account</p>
               </div>
            ) : (
              filteredCalls.map(call => (
                <button
                  key={call.id}
                  onClick={() => toggleCall(call.id)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl border transition-all flex items-center gap-4 group",
                    selectedCallIds.includes(call.id)
                      ? "bg-indigo-50 border-indigo-200"
                      : "bg-white border-slate-100 hover:border-slate-200"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded flex items-center justify-center border transition-colors",
                    selectedCallIds.includes(call.id) ? "bg-indigo-600 border-indigo-600" : "bg-white border-slate-200"
                  )}>
                    {selectedCallIds.includes(call.id) && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900 line-clamp-1">{call.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-[10px] font-medium text-slate-500 uppercase tracking-tighter">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {call.date}</span>
                      <span className="flex items-center gap-1"><User className="w-3 h-3" /> {call.rep}</span>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 mt-auto">
            <button
              onClick={handleStart}
              disabled={!selectedOppId || selectedCallIds.length === 0}
              className={cn(
                "w-full py-3 rounded-xl text-sm font-bold shadow-lg transition-all flex items-center justify-center gap-2",
                (!selectedOppId || selectedCallIds.length === 0)
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                  : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
              )}
            >
              <Sparkles className="w-4 h-4" />
              {selectedCallIds.length > 0 ? `Audit ${selectedCallIds.length} Call${selectedCallIds.length > 1 ? 's' : ''}` : 'Start Pipeline Audit'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
