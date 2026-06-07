import React from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle, 
  AlertTriangle,
  Globe,
  FileCheck,
  RefreshCw
} from 'lucide-react';

export const Reports: React.FC = () => {
  return (
    <div className="flex flex-col gap-lg animate-fadeIn text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md pb-md border-b border-outline">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white font-bold tracking-tight">Compliance Reports</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Structured compliance reporting, executive reviews, and export documentation.</p>
        </div>
        <div className="flex gap-sm">
          <button className="px-md py-sm rounded border border-outline bg-surface-container font-label-sm text-label-sm text-white hover:bg-white/5 transition-colors flex items-center gap-xs cursor-pointer">
            <Download size={14} />
            Export CSV
          </button>
          <button className="px-md py-sm rounded bg-primary text-white font-label-sm text-label-sm font-semibold hover:bg-primary/95 transition-colors flex items-center gap-xs cursor-pointer">
            <FileText size={14} />
            Generate PDF Report
          </button>
        </div>
      </div>

      {/* Executive Summary Preview */}
      <div className="glass-card rounded p-lg border border-outline bg-surface-container/30">
        <div className="flex items-center gap-sm mb-sm">
          <Globe size={18} className="text-primary" />
          <h3 className="font-label-md text-label-md uppercase tracking-wider text-white font-semibold">Executive Summary</h3>
        </div>
        <p className="font-body-md text-on-surface-variant leading-relaxed text-[15px]">
          During this auditing cycle (past 30 days), TRADESPHERE processed **14,285 global trade documents**. The system recorded an average **Compliance Index of 94/100**. A total of **24 transactions** were flagged for high risk, primarily stemming from incomplete ECCN declarations and supplier entities located in active transshipment hubs. Audit readiness stands at **98.2%**, with manual verification outstanding on UAE logistics routes.
        </p>
      </div>

      {/* Compliance Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {[
          { label: 'Sanctions Match Rate', value: '0.12%', change: '-0.04%', isPositive: true },
          { label: 'HTS Classification Accuracy', value: '97.4%', change: '+1.2%', isPositive: true },
          { label: 'Audit Cycle Time', value: '4.2h', change: '-1.5h', isPositive: true },
          { label: 'ECCN Coverage', value: '100%', change: 'Stable', isPositive: true }
        ].map((metric, i) => (
          <div key={i} className="glass-card rounded p-md border border-outline flex flex-col justify-between h-24">
            <span className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider">{metric.label}</span>
            <div className="flex justify-between items-end">
              <span className="font-headline-md text-headline-md text-white font-semibold">{metric.value}</span>
              <span className={`font-mono text-[10px] ${metric.change === 'Stable' ? 'text-on-surface-variant' : 'text-primary'}`}>
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Reports Details & Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Left: Detailed Analytics cards */}
        <div className="lg:col-span-2 flex flex-col gap-lg">
          {/* Card 1: Risk Assessment Report */}
          <div className="glass-card rounded p-lg border border-outline flex flex-col">
            <h3 className="font-headline-md text-headline-md text-white font-semibold mb-md">Operational Risk Analytics</h3>
            <div className="space-y-sm">
              {[
                { label: 'Denied Parties Screening', value: '99.98% Clear', status: 'Safe', icon: <CheckCircle size={16} className="text-primary" /> },
                { label: 'Dual-Use Goods Verification', value: '18 Items Flagged', status: 'Warning', icon: <AlertTriangle size={16} className="text-on-surface-variant" /> },
                { label: 'UBO (Ultimate Beneficial Owner) Check', value: '6 Pending Review', status: 'Action', icon: <RefreshCw size={16} className="text-primary animate-spin" /> }
              ].map((row, idx) => (
                <div key={idx} className="flex justify-between items-center p-sm rounded bg-surface border border-outline hover:border-outline-variant transition-colors">
                  <div className="flex items-center gap-sm">
                    {row.icon}
                    <span className="font-body-md text-white">{row.label}</span>
                  </div>
                  <div className="flex items-center gap-md">
                    <span className="font-mono text-sm text-on-surface-variant">{row.value}</span>
                    <span className={`font-label-sm text-[10px] uppercase border px-2 py-0.5 rounded ${
                      row.status === 'Safe' ? 'border-primary/20 bg-primary/5 text-primary' :
                      row.status === 'Warning' ? 'border-error/20 bg-error/5 text-error' :
                      'border-outline bg-surface-container text-on-surface-variant'
                    }`}>
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: HTS Mapping Intelligence */}
          <div className="glass-card rounded p-lg border border-outline flex flex-col">
            <h3 className="font-headline-md text-headline-md text-white font-semibold mb-md">HTS Code Match Performance</h3>
            <div className="flex-1 relative w-full h-40 mt-sm">
              <div className="absolute inset-0 flex items-end justify-between px-md pb-xs border-b border-outline">
                <div className="w-full flex flex-col items-center">
                  <div className="w-4/5 h-16 bg-primary/20 border border-primary/40 rounded-t-sm"></div>
                  <span className="font-mono text-[9px] text-on-surface-variant mt-1">HTS 84</span>
                </div>
                <div className="w-full flex flex-col items-center">
                  <div className="w-4/5 h-28 bg-primary/45 border border-primary rounded-t-sm"></div>
                  <span className="font-mono text-[9px] text-on-surface-variant mt-1">HTS 85</span>
                </div>
                <div className="w-full flex flex-col items-center">
                  <div className="w-4/5 h-12 bg-primary/10 border border-primary/25 rounded-t-sm"></div>
                  <span className="font-mono text-[9px] text-on-surface-variant mt-1">HTS 90</span>
                </div>
                <div className="w-full flex flex-col items-center">
                  <div className="w-4/5 h-32 bg-primary rounded-t-sm"></div>
                  <span className="font-mono text-[9px] text-on-surface-variant mt-1">HTS 39</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Audit Log / System Status */}
        <div className="glass-card rounded p-lg border border-outline flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-sm mb-lg border-b border-outline pb-sm">
              <FileCheck size={18} className="text-primary" />
              <h3 className="font-headline-md text-headline-md text-white font-bold">Audit Profiles</h3>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-md">Generated regulatory profiles ready for direct export to export control agencies.</p>
            
            <div className="space-y-sm">
              {[
                { name: 'CBP_Form_7501_Manifest.pdf', type: 'Customs Entry', size: '1.2 MB' },
                { name: 'EU_Dual_Use_Declaration.xlsx', type: 'Export Control', size: '420 KB' },
                { name: 'BIS_License_Exception_Log.pdf', type: 'License Log', size: '890 KB' }
              ].map((doc, idx) => (
                <div key={idx} className="p-sm rounded bg-surface border border-outline hover:border-primary/50 transition-colors flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center gap-xs">
                    <FileText size={16} className="text-on-surface-variant group-hover:text-primary transition-colors" />
                    <div>
                      <p className="font-label-md text-[12px] text-white font-semibold truncate max-w-[150px]">{doc.name}</p>
                      <p className="font-mono text-[9px] text-on-surface-variant">{doc.type}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[9px] text-on-surface-variant">{doc.size}</span>
                </div>
              ))}
            </div>
          </div>
          
          <button className="mt-lg w-full py-sm rounded bg-primary text-white font-label-md text-label-md hover:bg-primary/95 transition-all flex justify-center items-center gap-xs cursor-pointer">
            Export All Records (.ZIP)
          </button>
        </div>
      </div>
    </div>
  );
};
