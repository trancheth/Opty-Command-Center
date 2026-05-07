import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar, TopNav } from './components/Layout';
import Dashboard from './pages/Dashboard';
import AuditHistory from './pages/AuditHistory';
import AuditReport from './pages/AuditReport';
import ForecastRisk from './pages/ForecastRisk';
import RepHygiene from './pages/RepHygiene';
import Settings from './pages/Settings';
import NewAuditModal from './components/NewAuditModal';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Loader2, Sparkles, Database, FileSearch, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';
import { MOCK_OPPORTUNITIES } from './types';

// --- Audit Simulation Overlay ---
function AuditOverlay({ isOpen, onClose, context }: { isOpen: boolean; onClose: () => void; context: { oppId: string, callIds: string[] } | null }) {
  const [step, setStep] = useState(0);
  const selectedOpp = MOCK_OPPORTUNITIES.find(o => o.id === context?.oppId);
  
  const steps = [
    { label: "Ingesting transcripts", icon: Loader2 },
    { label: "Analyzing buying signals", icon: FileSearch },
    { label: "Comparing against Salesforce", icon: Database },
    { label: "Generating forecast recommendations", icon: Sparkles },
    { label: "Audit complete", icon: ShieldCheck },
  ];

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      const interval = setInterval(() => {
        setStep(prev => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              onClose();
              if (context?.oppId) {
                window.location.href = `/audits/${context.oppId}`;
              }
            }, 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen || !context) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl border border-slate-200"
      >
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 animate-pulse">
            <Target className="w-8 h-8" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-1">Pipeline Audit in Progress</h3>
            <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded inline-block mb-2">
              Processing {context.callIds.length} Call{context.callIds.length > 1 ? 's' : ''}
            </p>
            <p className="text-sm text-slate-500">Cross-referencing intelligence with <span className="font-bold text-slate-900">{selectedOpp?.name}</span></p>
          </div>
          
          <div className="w-full space-y-4">
            {steps.map((s, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ 
                  opacity: idx <= step ? 1 : 0.3,
                  x: 0,
                  color: idx === step ? '#4f46e5' : idx < step ? '#10b981' : '#94a3b8'
                }}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <s.icon className={cn("w-4 h-4", idx === step && "animate-spin")} />
                <span>{s.label}</span>
                {idx < step && <ShieldCheck className="w-4 h-4 text-emerald-500 ml-auto" />}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// --- Main App Wrapper ---
export default function App() {
  const [showSelection, setShowSelection] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditContext, setAuditContext] = useState<{ oppId: string, callIds: string[] } | null>(null);

  // Trigger audit selection globally for "New Audit" buttons
  useEffect(() => {
    const handleTrigger = (e: any) => {
      const isNewAuditBtn = e.target.innerText === 'New Audit' || e.target.closest('button')?.innerText === 'New Audit';
      if (isNewAuditBtn) {
        setShowSelection(true);
      }
    };
    window.addEventListener('click', handleTrigger);
    return () => window.removeEventListener('click', handleTrigger);
  }, []);

  const handleStartAudit = (oppId: string, callIds: string[]) => {
    setShowSelection(false);
    setAuditContext({ oppId, callIds });
    setIsAuditing(true);
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Sidebar />
        <main className="flex-1 flex flex-col min-w-0">
          <TopNav />
          <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/audits" element={<AuditHistory />} />
                <Route path="/audits/:id" element={<AuditReport />} />
                <Route path="/risk" element={<ForecastRisk />} />
                <Route path="/hygiene" element={<RepHygiene />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Dashboard />} />
              </Routes>
            </div>
          </div>
        </main>
        
        <AnimatePresence>
          {showSelection && (
            <NewAuditModal 
              isOpen={showSelection} 
              onClose={() => setShowSelection(false)} 
              onStartAudit={handleStartAudit}
            />
          )}

          {isAuditing && (
            <AuditOverlay 
              isOpen={isAuditing} 
              context={auditContext}
              onClose={() => {
                setIsAuditing(false);
                setAuditContext(null);
              }} 
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
