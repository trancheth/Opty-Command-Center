import { 
  Settings as SettingsIcon, 
  Database, 
  MessageSquare, 
  Zap, 
  Bell, 
  Shield, 
  Link as LinkIcon, 
  Check, 
  RefreshCcw,
  Sliders,
  ToggleLeft,
  Cloud,
  Slack,
  Mail,
  Video,
  ChevronRight
} from 'lucide-react';
import { Card } from '../components/Layout';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('integration');

  const tabs = [
    { id: 'integration', label: 'Integrations', icon: LinkIcon },
    { id: 'ai-rules', label: 'AI Rules', icon: Zap },
    { id: 'forecast', label: 'Forecast Policy', icon: Sliders },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">System Settings</h1>
          <p className="text-slate-500 text-sm">Configure data sources, AI audit logic, and notification thresholds.</p>
        </div>
      </div>

      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all",
              activeTab === tab.id 
                ? "bg-white text-indigo-600 shadow-sm" 
                : "text-slate-500 hover:text-slate-900"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {activeTab === 'integration' && (
            <div className="space-y-6 animate-in slide-in-from-left-2 transition-all">
              <Card title="Primary Data Sources" subtitle="Connect your CRM and communication tools" icon={Database}>
                <div className="space-y-4">
                  {[
                    { name: 'Salesforce', status: 'Connected', icon: Cloud, detail: 'RevOpsOrg-012 • Last sync: 2m ago' },
                    { name: 'Gong.io', status: 'Connected', icon: MessageSquare, detail: 'Active • 412 transcripts synced this week' },
                    { name: 'Slack', status: 'Connected', icon: Slack, detail: 'Channel: #revenue-alerts' },
                  ].map((integ, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-sm">
                          <integ.icon className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{integ.name}</p>
                          <p className="text-[10px] text-slate-500 font-medium">{integ.detail}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                           <Check className="w-3 h-3" /> {integ.status}
                        </span>
                        <button className="p-2 text-slate-400 hover:text-slate-600">
                           <RefreshCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-3 mt-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 text-sm font-bold hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/10 transition-all flex items-center justify-center gap-2">
                    <LinkIcon className="w-4 h-4" /> Connect New Integration
                  </button>
                </div>
              </Card>

              <Card title="Transcript Ingestion" subtitle="Configure sources for AI analysis" icon={Video}>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Auto-sync Meeting Transcripts</p>
                      <p className="text-xs text-slate-500">Automatically ingest calls from Zoom and Google Meet</p>
                    </div>
                    <div className="w-10 h-6 bg-indigo-600 rounded-full relative p-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                    </div>
                  </div>
                  <div className="pl-4 border-l-2 border-slate-100 space-y-4">
                    <div className="flex items-center justify-between opacity-50">
                      <span className="text-xs font-medium text-slate-600">Zoom integration</span>
                      <span className="text-[10px] font-bold text-slate-400">ACTIVE</span>
                    </div>
                     <div className="flex items-center justify-between opacity-50">
                      <span className="text-xs font-medium text-slate-600">Google Meet integration</span>
                      <span className="text-[10px] font-bold text-slate-400">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'ai-rules' && (
            <div className="space-y-6 animate-in slide-in-from-left-2 transition-all">
              <Card title="AI Audit Safeguards" subtitle="Control AI behavior and detection flags" icon={Zap}>
                <div className="space-y-6">
                  {[
                    { label: 'Auto-detect MEDDPICC evidence', desc: 'Flags missing fields across all deal levels', active: true },
                    { label: 'Require procurement mention for Commit', desc: 'Flags Commit deals where no procurement contact is found', active: true },
                    { label: 'Highlight Stage Drift > 2 stages', desc: 'Alerts when SF stage is significantly ahead of transcript intel', active: true },
                    { label: 'Auto-Detect Competitor Mentions', desc: 'Screens transcripts for known competitor names', active: false },
                  ].map((rule, i) => (
                    <div key={i} className="flex items-center justify-between group">
                      <div className="max-w-md">
                        <p className="text-sm font-bold text-slate-900">{rule.label}</p>
                        <p className="text-xs text-slate-500">{rule.desc}</p>
                      </div>
                      <div className={cn(
                        "w-10 h-6 rounded-full relative p-1 cursor-pointer transition-colors",
                        rule.active ? "bg-indigo-600" : "bg-slate-200"
                      )}>
                        <div className={cn(
                          "w-4 h-4 bg-white rounded-full absolute transition-all",
                          rule.active ? "right-1" : "left-1"
                        )} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Confidence Thresholds" icon={Shield}>
                <div className="space-y-8 mt-4">
                   <div>
                      <div className="flex justify-between mb-4">
                        <span className="text-xs font-bold text-slate-700">Audit Confidence Level</span>
                        <span className="text-xs font-bold text-indigo-600">75%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full relative">
                        <div className="absolute h-full bg-indigo-600 rounded-full w-[75%]" />
                        <div className="absolute w-4 h-4 bg-white border-2 border-indigo-600 rounded-full top-1/2 -translate-y-1/2 left-[75%] shadow-sm" />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">Suggested updates will only be surfaces if AI confidence exceeds this threshold.</p>
                   </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'forecast' && (
            <div className="space-y-6 animate-in slide-in-from-left-2 transition-all">
               <Card title="Forecast Policy Rules" icon={Sliders}>
                  <div className="space-y-4">
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Quarterly Reset Behavior</p>
                     <div className="p-4 border border-slate-100 rounded-xl bg-slate-50 space-y-4">
                        <div className="flex items-center justify-between">
                           <span className="text-sm font-medium text-slate-700">Auto-push stale deals to next Q</span>
                           <div className="w-10 h-6 bg-slate-200 rounded-full relative p-1">
                              <div className="w-4 h-4 bg-white rounded-full absolute left-1" />
                           </div>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-sm font-medium text-slate-700">Mandatory override on 3rd push</span>
                           <div className="w-10 h-6 bg-indigo-600 rounded-full relative p-1">
                              <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                           </div>
                        </div>
                     </div>
                  </div>
               </Card>
            </div>
          )}

          {activeTab === 'notifications' && (
            <Card title="Notification Preferences" icon={Bell}>
               <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                     <div>
                        <p className="text-sm font-bold text-slate-900">Daily Digest Email</p>
                        <p className="text-xs text-slate-500">Summary of all audit results sent at 8 AM daily</p>
                     </div>
                     <div className="w-10 h-6 bg-indigo-600 rounded-full relative p-1">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                     </div>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                     <div>
                        <p className="text-sm font-bold text-slate-900">Real-time Slack Alerts</p>
                        <p className="text-xs text-slate-500">Immediate alerts for high-risk commit flips</p>
                     </div>
                     <div className="w-10 h-6 bg-indigo-600 rounded-full relative p-1">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                     </div>
                  </div>
               </div>
            </Card>
          )}
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card title="Team Statistics" className="bg-slate-900 text-white border-none shadow-xl">
             <div className="space-y-6 my-2">
                <div>
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Users Syncing</p>
                   <p className="text-2xl font-black">42 AEs</p>
                </div>
                <div>
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Total Transcripts</p>
                   <p className="text-2xl font-black">12,402</p>
                </div>
                <div>
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Storage Used</p>
                   <p className="text-sm font-medium text-slate-400">8.4GB of 20GB</p>
                   <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[42%]" />
                   </div>
                </div>
             </div>
          </Card>

          <Card title="Help & Support">
             <div className="space-y-4">
                <button className="w-full flex items-center justify-between group">
                   <span className="text-xs font-semibold text-slate-600 group-hover:text-indigo-600">Documentation</span>
                   <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
                <button className="w-full flex items-center justify-between group">
                   <span className="text-xs font-semibold text-slate-600 group-hover:text-indigo-600">API Access</span>
                   <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
                <button className="w-full flex items-center justify-between group">
                   <span className="text-xs font-semibold text-slate-600 group-hover:text-indigo-600">Contact Support</span>
                   <ChevronRight className="w-4 h-4 text-slate-300" />
                </button>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
