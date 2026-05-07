import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  ChevronRight, 
  Bell, 
  User, 
  Settings, 
  FileText, 
  AlertTriangle, 
  Users,
  ChevronDown,
  ExternalLink,
  Target,
  BarChart3,
  CheckCircle2,
  Clock,
  SendHorizontal,
  X,
  Check,
  TrendingDown,
  Stethoscope,
  Filter,
  PanelLeftClose,
  PanelLeftOpen,
  FileSearch
} from 'lucide-react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// --- Sidebar ---
export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navItems = [
    { icon: LayoutDashboard, label: 'Opty Command Center', path: '/' },
    { icon: FileSearch, label: 'Audit History', path: '/audits' },
    { icon: AlertTriangle, label: 'Forecast Risk', path: '/risk' },
    { icon: Stethoscope, label: 'Rep Hygiene', path: '/hygiene' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <motion.aside 
      animate={{ width: isCollapsed ? 80 : 256 }}
      className="bg-slate-950 border-r border-slate-800 h-screen sticky top-0 flex flex-col transition-colors group"
    >
      <div className="p-4 flex flex-col h-full">
        <div className={cn("flex items-center mb-8 h-10", isCollapsed ? "justify-center" : "justify-between px-2")}>
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2"
              >
                <div className="p-1.5 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-900/20">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-sm tracking-widest text-white uppercase whitespace-nowrap">Pipeline Auditor</span>
              </motion.div>
            )}
            {isCollapsed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="p-1.5 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-900/20"
              >
                <Target className="w-5 h-5 text-white" />
              </motion.div>
            )}
          </AnimatePresence>
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={cn(
              "p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-all",
              isCollapsed && "mt-2"
            )}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group/nav",
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-100",
                isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
              {isCollapsed && (
                <div className="absolute left-16 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover/nav:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-xl border border-slate-800">
                  {item.label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          {!isCollapsed && (
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800/50">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Workspace Health</p>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-400">Pipeline Quality</span>
                <span className="text-[10px] font-bold text-emerald-500">92%</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]" />
              </div>
            </div>
          )}

          <div className={cn(
            "flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 cursor-pointer transition-all",
            isCollapsed && "justify-center"
          )}>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <User className="w-4 h-4 text-indigo-400" />
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate">Jordan Kohler</p>
                <p className="text-[10px] text-slate-500 truncate">RevOps Director</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

// --- Top Nav ---
export function TopNav() {
  return (
    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 cursor-pointer hover:text-slate-900 whitespace-nowrap overflow-hidden">
          <span>Acme Global Corp</span>
          <ChevronDown className="w-4 h-4" />
        </div>
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search opportunities, reps, or acounts..." 
            className="w-full bg-slate-100 border-none rounded-full py-1.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all">
          <Bell className="w-5 h-5" />
        </button>
        <button className="h-9 px-4 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer ml-2">
          New Audit
        </button>
      </div>
    </header>
  );
}

// --- Common UI Components ---
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  icon?: any;
  action?: React.ReactNode;
  className?: string;
  key?: React.Key;
}

export function Card({ children, className, title, subtitle, icon: Icon, action, ...props }: CardProps) {
  return (
    <div className={cn("bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden", className)} {...props}>
      {(title || Icon) && (
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {Icon && <div className="p-1.5 bg-slate-50 rounded-lg"><Icon className="w-4 h-4 text-slate-600" /></div>}
            <div>
              {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
            </div>
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const getStyle = () => {
    switch (status.toLowerCase()) {
      case 'high':
      case 'high risk':
      case 'action needed':
        return 'bg-red-50 text-red-700 border-red-100';
      case 'medium':
      case 'medium risk':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'low':
      case 'healthy':
      case 'complete':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <span className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold border capitalize leading-none", getStyle())}>
      {status}
    </span>
  );
}

export function ConfidenceScore({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };
  
  const getBg = () => {
    if (score >= 90) return 'bg-emerald-50';
    if (score >= 70) return 'bg-amber-50';
    return 'bg-red-50';
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", getBg(), getColor())}>
        {score}%
      </div>
      <div className="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full", score >= 90 ? 'bg-emerald-500' : score >= 70 ? 'bg-amber-500' : 'bg-red-500')} 
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}
