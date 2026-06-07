import React, { useState } from 'react';
import { Lightbulb, TrendingUp, AlertTriangle, Map, FileX, CheckCircle, BarChart2, ChevronDown } from 'lucide-react';

type ReportType = 'global' | 'supplier' | 'customs' | 'transaction' | 'exposure';

const mockData = {
  global: {
    title: 'Global Trade Analysis',
    riskTrend: { value: '14% Increase', reason: 'Driven by recent OFAC updates', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    complianceRate: { value: '98.2%', reason: '+2.1% from last month', color: 'text-tertiary', iconBg: 'bg-tertiary/10 border-tertiary/20 text-tertiary' },
    missingField: { value: 'ECCN Codes', reason: 'Missing in 42% of tech imports', color: 'text-secondary', iconBg: 'bg-secondary/10 border-secondary/20 text-secondary' },
    countries: [
      { country: 'China', score: 85, color: 'bg-error' },
      { country: 'Russia', score: 95, color: 'bg-error' },
      { country: 'Germany', score: 15, color: 'bg-tertiary' },
      { country: 'UAE', score: 45, color: 'bg-secondary' },
      { country: 'Brazil', score: 30, color: 'bg-primary' },
    ],
    recommendations: [
      { title: 'Update ECCN Validation Rules', desc: 'High frequency of missing ECCN codes detected. Implement mandatory pre-validation on the supplier portal for HTS chapter 84 & 85.', type: 'border-l-tertiary' },
      { title: 'Halt UAE Transshipments', desc: 'Recent SDN list updates flag two major forwarding hubs in Dubai. Recommend routing critical tech shipments through alternate corridors.', type: 'border-l-error' },
      { title: 'Audit Semiconductor Imports', desc: 'Trade patterns show a 300% spike in microchip imports. Initiate a proactive end-use certificate audit to prevent dual-use violations.', type: 'border-l-secondary' }
    ],
    anomalies: [
      { type: 'Mismatched Invoice vs PO Value', count: 12, risk: 'Medium', riskColor: 'text-secondary', action: 'Review' },
      { type: 'Expired End-User Certificate', count: 3, risk: 'High', riskColor: 'text-error', action: 'Review' },
      { type: 'Unverified Incoterms', count: 45, risk: 'Low', riskColor: 'text-tertiary', action: 'Auto-Fix' },
    ]
  },
  supplier: {
    title: 'Supplier Risk Analysis',
    riskTrend: { value: '5% Decrease', reason: 'Fewer flagged entities in APAC', color: 'text-tertiary', iconBg: 'bg-tertiary/10 border-tertiary/20 text-tertiary' },
    complianceRate: { value: '94.9%', reason: 'Due to missing UBO data', color: 'text-secondary', iconBg: 'bg-secondary/10 border-secondary/20 text-secondary' },
    missingField: { value: 'Beneficial Ownership', reason: 'Unverified for 12 key entities', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    countries: [
      { country: 'Vietnam', score: 60, color: 'bg-secondary' },
      { country: 'India', score: 45, color: 'bg-secondary' },
      { country: 'Turkey', score: 75, color: 'bg-error' },
      { country: 'Singapore', score: 10, color: 'bg-tertiary' },
      { country: 'UK', score: 5, color: 'bg-primary' },
    ],
    recommendations: [
      { title: 'Investigate Turkey Forwarders', desc: 'Several logistics companies in Istanbul are masking origins. Enable secondary screening layer.', type: 'border-l-error' },
      { title: 'Whitelist Approved UK Partners', desc: 'Routine false positives for 5 UK suppliers. Add to green list to improve throughput.', type: 'border-l-tertiary' },
    ],
    anomalies: [
      { type: 'SDN List Name Match (Fuzzy)', count: 8, risk: 'High', riskColor: 'text-error', action: 'Hold' },
      { type: 'Missing UBO Documentation', count: 12, risk: 'Medium', riskColor: 'text-secondary', action: 'Request Info' },
    ]
  },
  customs: {
    title: 'Customs Compliance',
    riskTrend: { value: 'High Volatility', reason: 'New EU Carbon Border Tax', color: 'text-secondary', iconBg: 'bg-secondary/10 border-secondary/20 text-secondary' },
    complianceRate: { value: '91.4%', reason: '-3.2% due to reclassifications', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    missingField: { value: 'Country of Origin', reason: 'Missing on 15% of manifests', color: 'text-secondary', iconBg: 'bg-secondary/10 border-secondary/20 text-secondary' },
    countries: [
      { country: 'China', score: 75, color: 'bg-secondary' },
      { country: 'Mexico', score: 40, color: 'bg-primary' },
      { country: 'Canada', score: 20, color: 'bg-tertiary' },
      { country: 'Vietnam', score: 55, color: 'bg-secondary' },
      { country: 'India', score: 60, color: 'bg-secondary' },
    ],
    recommendations: [
      { title: 'Optimize Steel Sourcing', desc: 'EU CBAM implementation will increase steel import costs by 18%. Consider North American suppliers.', type: 'border-l-error' },
      { title: 'Verify USMCA Certificates', desc: 'Automated check found 23 invalid certificates from Mexico. Re-verify to claim preferential rates.', type: 'border-l-secondary' },
    ],
    anomalies: [
      { type: 'HTS Code Mismatch (Ch 85)', count: 34, risk: 'Medium', riskColor: 'text-secondary', action: 'Reclassify' },
      { type: 'Invalid Preferential Origin', count: 23, risk: 'High', riskColor: 'text-error', action: 'Review' },
    ]
  },
  transaction: {
    title: 'Transaction Monitoring',
    riskTrend: { value: 'Stable', reason: 'Normal volume for Q4', color: 'text-tertiary', iconBg: 'bg-tertiary/10 border-tertiary/20 text-tertiary' },
    complianceRate: { value: '99.1%', reason: 'Improved automated screening', color: 'text-tertiary', iconBg: 'bg-tertiary/10 border-tertiary/20 text-tertiary' },
    missingField: { value: 'Payment Terms', reason: 'Missing on 5% of invoices', color: 'text-primary', iconBg: 'bg-primary/10 border-primary/20 text-primary' },
    countries: [
      { country: 'Switzerland', score: 5, color: 'bg-tertiary' },
      { country: 'Panama', score: 65, color: 'bg-secondary' },
      { country: 'Cyprus', score: 70, color: 'bg-error' },
      { country: 'United States', score: 12, color: 'bg-primary' },
      { country: 'Japan', score: 8, color: 'bg-tertiary' },
    ],
    recommendations: [
      { title: 'Review Cyprus Entities', desc: 'Increased transaction volume through Cyprus holding companies detected. Escalate UBO checks.', type: 'border-l-error' },
      { title: 'Automate Swiss Clearances', desc: 'Historical data shows 99.9% clean rate for Swiss tech imports. Consider fast-track approval.', type: 'border-l-tertiary' },
    ],
    anomalies: [
      { type: 'Unusually Large Transaction', count: 2, risk: 'High', riskColor: 'text-error', action: 'Hold' },
      { type: 'Split Payments Detected', count: 7, risk: 'Medium', riskColor: 'text-secondary', action: 'Review' },
    ]
  },
  exposure: {
    title: 'TRADESPHERE Exposure Report',
    riskTrend: { value: '8% Increase', reason: 'New supply chain tiers added', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    complianceRate: { value: '88.5%', reason: 'Due to missing Tier 3 data', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    missingField: { value: 'Tier 3 Sub-suppliers', reason: 'Hidden in 60% of supply chains', color: 'text-error', iconBg: 'bg-error/10 border-error/20 text-error' },
    countries: [
      { country: 'Iran (Indirect)', score: 90, color: 'bg-error' },
      { country: 'North Korea (Indirect)', score: 100, color: 'bg-error' },
      { country: 'China', score: 60, color: 'bg-secondary' },
      { country: 'Belarus', score: 85, color: 'bg-error' },
      { country: 'Malaysia', score: 35, color: 'bg-primary' },
    ],
    recommendations: [
      { title: 'Investigate Indirect DPRK Exposure', desc: 'Deep network analysis indicates potential 3rd-tier components sourcing from North Korea via Chinese brokers.', type: 'border-l-error' },
      { title: 'Map Tier 3 Suppliers', desc: 'Send mandatory disclosures to Tier 1 suppliers regarding their upstream components to mitigate exposure.', type: 'border-l-secondary' },
    ],
    anomalies: [
      { type: 'Hidden Ownership Links', count: 5, risk: 'High', riskColor: 'text-error', action: 'Investigate' },
      { type: 'Transshipment Route Anomaly', count: 18, risk: 'Medium', riskColor: 'text-secondary', action: 'Review' },
    ]
  }
};

export const AIInsights: React.FC = () => {
  const [reportType, setReportType] = useState<ReportType>('global');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const currentData = mockData[reportType];

  return (
    <div className="flex flex-col gap-lg animate-fadeIn">
      {/* Title & Dropdown */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold flex items-center gap-xs">
            <Lightbulb className="text-primary" /> AI Insights & Analytics
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Machine learning-driven trend analysis, risk forecasting, and compliance optimization recommendations.
          </p>
        </div>
        
        {/* Dropdown Menu */}
        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-sm px-md py-sm bg-surface-container border border-white/10 hover:border-primary/50 rounded-lg text-on-surface font-label-sm transition-all cursor-pointer min-w-[260px] justify-between"
          >
            <span>{currentData.title}</span>
            <ChevronDown size={16} className={`text-on-surface-variant transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {dropdownOpen && (
            <div className="absolute top-full mt-xs right-0 w-full glass-card rounded-lg border border-white/10 overflow-hidden z-20 shadow-xl animate-fadeIn">
              <button 
                onClick={() => { setReportType('global'); setDropdownOpen(false); }}
                className={`w-full text-left px-md py-sm text-body-sm hover:bg-white/5 transition-colors cursor-pointer ${reportType === 'global' ? 'text-primary bg-primary/5 font-semibold' : 'text-on-surface'}`}
              >
                Global Trade Analysis
              </button>
              <button 
                onClick={() => { setReportType('supplier'); setDropdownOpen(false); }}
                className={`w-full text-left px-md py-sm text-body-sm hover:bg-white/5 transition-colors cursor-pointer ${reportType === 'supplier' ? 'text-primary bg-primary/5 font-semibold' : 'text-on-surface'}`}
              >
                Supplier Risk Analysis
              </button>
              <button 
                onClick={() => { setReportType('customs'); setDropdownOpen(false); }}
                className={`w-full text-left px-md py-sm text-body-sm hover:bg-white/5 transition-colors cursor-pointer ${reportType === 'customs' ? 'text-primary bg-primary/5 font-semibold' : 'text-on-surface'}`}
              >
                Customs Compliance
              </button>
              <button 
                onClick={() => { setReportType('transaction'); setDropdownOpen(false); }}
                className={`w-full text-left px-md py-sm text-body-sm hover:bg-white/5 transition-colors cursor-pointer ${reportType === 'transaction' ? 'text-primary bg-primary/5 font-semibold' : 'text-on-surface'}`}
              >
                Transaction Monitoring
              </button>
              <button 
                onClick={() => { setReportType('exposure'); setDropdownOpen(false); }}
                className={`w-full text-left px-md py-sm text-body-sm hover:bg-white/5 transition-colors cursor-pointer ${reportType === 'exposure' ? 'text-primary bg-primary/5 font-semibold' : 'text-on-surface'}`}
              >
                TRADESPHERE Exposure Report
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Top Highlight Cards */}
        <div className="glass-card rounded-xl p-md flex items-center gap-md">
          <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${currentData.riskTrend.iconBg}`}>
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Risk Trend</p>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">{currentData.riskTrend.value}</h4>
            <p className={`font-body-sm text-[12px] ${currentData.riskTrend.color}`}>{currentData.riskTrend.reason}</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-md flex items-center gap-md">
          <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${currentData.complianceRate.iconBg}`}>
            <BarChart2 size={24} />
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Compliance Rate</p>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">{currentData.complianceRate.value}</h4>
            <p className={`font-body-sm text-[12px] ${currentData.complianceRate.color}`}>{currentData.complianceRate.reason}</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-md flex items-center gap-md">
          <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${currentData.missingField.iconBg}`}>
            <FileX size={24} />
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Top Missing Field</p>
            <h4 className="font-headline-sm text-headline-sm text-on-surface font-bold">{currentData.missingField.value}</h4>
            <p className={`font-body-sm text-[12px] ${currentData.missingField.color}`}>{currentData.missingField.reason}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Country-wise Analysis */}
        <div className="glass-card rounded-xl p-lg flex flex-col h-[380px]">
          <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-md flex items-center gap-xs">
            <Map className="text-primary" size={20} /> Country-wise Risk Exposure
          </h3>
          <div className="flex-1 space-y-md mt-sm overflow-y-auto pr-sm">
            {currentData.countries.map((c) => (
              <div key={c.country} className="flex flex-col gap-xs">
                <div className="flex justify-between text-body-sm font-body-sm text-on-surface">
                  <span>{c.country}</span>
                  <span className="text-on-surface-variant font-mono">{c.score}/100</span>
                </div>
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className={`h-full ${c.color} rounded-full transition-all duration-500`} style={{ width: `${c.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="glass-card rounded-xl p-lg flex flex-col h-[380px]">
          <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-md flex items-center gap-xs">
            <CheckCircle className="text-tertiary" size={20} /> AI Recommendations
          </h3>
          <div className="flex-1 space-y-sm overflow-y-auto pr-sm">
            {currentData.recommendations.map((rec, idx) => (
              <div key={idx} className={`p-md rounded bg-surface-container border border-white/5 border-l-2 ${rec.type} hover:bg-white/5 transition-colors`}>
                <h4 className="font-label-md text-label-md text-on-surface font-semibold mb-1">{rec.title}</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant text-[12px]">
                  {rec.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Frequently Missing Fields Breakdown */}
      <div className="glass-card rounded-xl p-lg flex flex-col">
        <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-md flex items-center gap-xs">
          <AlertTriangle className="text-secondary" size={20} /> Anomaly Detection Log
        </h3>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-on-surface-variant text-label-sm font-label-sm">
                <th className="py-sm font-medium">Anomaly Type</th>
                <th className="py-sm font-medium">Affected Documents</th>
                <th className="py-sm font-medium">Risk Impact</th>
                <th className="py-sm font-medium text-right">Action Required</th>
              </tr>
            </thead>
            <tbody className="text-body-sm text-on-surface font-body-sm">
              {currentData.anomalies.map((anom, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-md">{anom.type}</td>
                  <td className="py-md">{anom.count} instances</td>
                  <td className="py-md"><span className={anom.riskColor}>{anom.risk}</span></td>
                  <td className="py-md text-right"><button className="text-primary hover:underline cursor-pointer">{anom.action}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
