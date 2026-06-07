import React from 'react';
import { 
  FileText, 
  ShieldCheck, 
  AlertTriangle, 
  RefreshCw, 
  TrendingUp, 
  ArrowRight, 
  Lightbulb, 
  Shield, 
  Download, 
  Calendar,
  Layers
} from 'lucide-react';
import { mockActivityLogs, mockAIInsights } from '../data/mockData';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-lg animate-fadeIn text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-md border-b border-outline">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white font-bold tracking-tight">System Overview</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Real-time trade compliance monitoring and risk intelligence.</p>
        </div>
        <div className="flex gap-sm">
          <button className="px-md py-sm rounded border border-outline bg-surface-container font-label-sm text-label-sm text-white hover:bg-white/5 transition-colors flex items-center gap-xs cursor-pointer">
            <Calendar size={14} className="text-on-surface-variant" />
            Last 30 Days
          </button>
          <button className="px-md py-sm rounded bg-primary text-white font-label-sm text-label-sm font-semibold hover:bg-primary/95 transition-colors flex items-center gap-xs cursor-pointer">
            <Download size={14} />
            Export Report
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {/* Metric 1: Total Documents */}
        <div 
          onClick={() => onNavigate('documents')}
          className="glass-card rounded p-lg flex flex-col justify-between h-32 border border-outline hover:border-primary transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="font-label-md text-label-md text-on-surface-variant">Ingested Documents</span>
            <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary transition-colors">
              <FileText size={18} />
            </div>
          </div>
          <div className="flex items-end gap-sm">
            <span className="font-headline-xl text-headline-xl text-white font-semibold">14,285</span>
            <span className="font-label-sm text-label-sm text-primary mb-1 flex items-center gap-xs">
              +12% <TrendingUp size={12} />
            </span>
          </div>
        </div>

        {/* Metric 2: Compliance Score */}
        <div 
          onClick={() => onNavigate('compliance')}
          className="glass-card rounded p-lg flex items-center justify-between h-32 border border-outline hover:border-primary transition-all cursor-pointer group"
        >
          <div className="flex flex-col h-full justify-between">
            <span className="font-label-md text-label-md text-on-surface-variant">Global Compliance Index</span>
            <div>
              <span className="font-headline-lg text-headline-lg text-white font-semibold">94</span>
              <span className="text-on-surface-variant font-body-sm text-body-sm">/100</span>
            </div>
          </div>
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="radial-progress w-full h-full" viewBox="0 0 100 100">
              <circle className="radial-bg" cx="50" cy="50" fill="none" r="45" strokeWidth="8" />
              <circle className="radial-val" cx="50" cy="50" fill="none" r="45" strokeLinecap="round" strokeWidth="8" />
            </svg>
            <span className="absolute text-primary">
              <ShieldCheck size={20} />
            </span>
          </div>
        </div>

        {/* Metric 3: High Risk Tx */}
        <div 
          onClick={() => onNavigate('transactions')}
          className="glass-card rounded p-lg flex flex-col justify-between h-32 border border-outline hover:border-error transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <span className="font-label-md text-label-md text-on-surface-variant">Sanctions & High Risk Events</span>
            <div className="w-8 h-8 rounded bg-error/10 flex items-center justify-center text-error">
              <AlertTriangle size={18} />
            </div>
          </div>
          <div className="flex items-end gap-sm">
            <span className="font-headline-xl text-headline-xl text-error font-semibold">24</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">Needs immediate review</span>
          </div>
        </div>

        {/* Metric 4: Active Reviews */}
        <div className="glass-card rounded p-lg flex flex-col justify-between h-32 border border-outline hover:border-primary transition-all group">
          <div className="flex justify-between items-start">
            <span className="font-label-md text-label-md text-on-surface-variant">Pending Audit Logs</span>
            <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
              <RefreshCw size={18} />
            </div>
          </div>
          <div className="flex items-end gap-sm">
            <span className="font-headline-xl text-headline-xl text-white font-semibold">156</span>
            <span className="font-label-sm text-label-sm text-primary mb-1">-5%</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Main */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg flex-1">
        {/* Left Column (Chart & Activities) */}
        <div className="lg:col-span-2 flex flex-col gap-lg">
          {/* Chart Area */}
          <div className="glass-card rounded p-lg flex flex-col h-80 border border-outline">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-headline-md text-headline-md text-white font-semibold">Regulatory Risk Trend</h3>
              <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                •••
              </button>
            </div>
            <div className="flex-1 relative w-full mt-4">
              <div className="absolute inset-0 flex flex-col justify-between border-l border-b border-outline pb-6 pl-4">
                <div className="border-b border-outline w-full h-0 relative">
                  <span className="absolute -left-6 -top-2 text-[10px] text-on-surface-variant font-label-sm">High</span>
                </div>
                <div className="border-b border-outline w-full h-0 relative">
                  <span className="absolute -left-6 -top-2 text-[10px] text-on-surface-variant font-label-sm">Med</span>
                </div>
                <div className="border-b border-outline w-full h-0 relative">
                  <span className="absolute -left-6 -top-2 text-[10px] text-on-surface-variant font-label-sm">Low</span>
                </div>
                <div className="flex justify-between absolute bottom-0 left-4 right-0 pt-2 text-[10px] text-on-surface-variant font-label-sm">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </div>
              <div className="absolute inset-0 ml-4 mb-6 overflow-hidden">
                <div className="chart-bg absolute inset-0"></div>
                <div className="chart-line absolute inset-0"></div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="glass-card rounded p-lg flex-1 flex flex-col min-h-[300px] border border-outline">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-headline-md text-headline-md text-white font-semibold">Executive Audit Log</h3>
              <button 
                onClick={() => onNavigate('transactions')}
                className="font-label-sm text-label-sm text-primary hover:underline transition-colors flex items-center gap-xs cursor-pointer"
              >
                Full Access <ArrowRight size={14} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-2 space-y-sm">
              {mockActivityLogs.map((log) => (
                <div 
                  key={log.id} 
                  className="flex items-center justify-between p-sm rounded hover:bg-white/5 transition-colors border-b border-outline last:border-0"
                >
                  <div className="flex items-center gap-md">
                    <div className={`w-10 h-10 rounded flex items-center justify-center ${
                      log.severity === 'Critical' ? 'bg-error/10 text-error' :
                      log.severity === 'Action Req' ? 'bg-primary/10 text-primary' :
                      'bg-surface-container text-on-surface-variant'
                    }`}>
                      {log.severity === 'Critical' ? <AlertTriangle size={18} /> : 
                       log.severity === 'Action Req' ? <RefreshCw size={18} /> : 
                       <ShieldCheck size={18} />}
                    </div>
                    <div>
                      <p className="font-body-md text-body-md text-white font-medium">{log.title}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{log.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-label-sm text-label-sm px-2 py-1 rounded inline-block mb-1 border ${
                      log.severity === 'Critical' ? 'border-error/20 bg-error/5 text-error' :
                      log.severity === 'Action Req' ? 'border-primary/20 bg-primary/5 text-primary' :
                      'border-outline bg-surface-container text-on-surface-variant'
                    }`}>
                      {log.severity}
                    </div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Executive Intelligence Recommendations) */}
        <div className="glass-card rounded p-lg flex flex-col border border-outline">
          <div className="flex items-center gap-sm mb-lg border-b border-outline pb-sm">
            <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary">
              <Layers size={18} />
            </div>
            <h3 className="font-headline-md text-headline-md text-white font-bold">Intelligence Feed</h3>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Key action items identified by risk patterns and regulatory monitoring.</p>
          
          <div className="space-y-sm flex-1">
            {mockAIInsights.map((insight) => (
              <div 
                key={insight.id} 
                className={`p-md rounded bg-surface border hover:border-primary/50 transition-colors cursor-pointer group ${
                  insight.type === 'alert' ? 'border-error/20 hover:border-error/50' : 'border-outline'
                }`}
              >
                <div className="flex items-start gap-sm">
                  <span className={`mt-1 ${
                    insight.type === 'alert' ? 'text-error' : 'text-primary'
                  }`}>
                    {insight.type === 'alert' ? <AlertTriangle size={16} /> :
                     insight.type === 'shield' ? <Shield size={16} /> :
                     <Lightbulb size={16} />}
                  </span>
                  <div>
                    <p className={`font-label-md text-label-md mb-1 transition-colors ${
                      insight.type === 'alert' ? 'text-error font-semibold' : 'text-white group-hover:text-primary'
                    }`}>
                      {insight.title}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px]">{insight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => onNavigate('ai-assistant')}
            className="mt-lg w-full py-sm rounded bg-surface border border-outline text-primary font-label-md text-label-md hover:bg-white/5 transition-colors flex justify-center items-center gap-xs cursor-pointer"
          >
            Access Intelligence Workspace
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
