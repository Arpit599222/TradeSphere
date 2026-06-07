import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  HelpCircle, 
  ArrowRight,
  Info,
  CheckCircle,
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { 
  mockRecommendations, 
  mockMissingInfoItems, 
  mockRiskExplanations
} from '../data/mockData';
import type { 
  UploadedDocument, 
  Recommendation,
  MissingInfoItem
} from '../data/mockData';

interface ComplianceAnalyzerProps {
  document: UploadedDocument | null;
  onNavigate: (page: string) => void;
}

export const ComplianceAnalyzer: React.FC<ComplianceAnalyzerProps> = ({ document, onNavigate }) => {
  // If no document is passed, fallback to a default completed one (e.g. DOC-001)
  const defaultDoc: UploadedDocument = {
    id: 'DOC-2026-001',
    name: 'INV-89241-GlobalLogistics.pdf',
    type: 'Invoice',
    size: '2.4 MB',
    date: '2026-06-07 09:15',
    status: 'Completed',
    complianceScore: 94,
  };

  const activeDoc = document || defaultDoc;

  const [score, setScore] = useState(activeDoc.complianceScore || 90);
  const [recommendations, setRecommendations] = useState<Recommendation[]>(mockRecommendations);
  const [missingInfo, setMissingInfo] = useState<MissingInfoItem[]>(mockMissingInfoItems);
  const [loading, setLoading] = useState(false);

  // Re-sync when document changes
  useEffect(() => {
    setScore(activeDoc.complianceScore || 90);
    setRecommendations(mockRecommendations);
    setMissingInfo(mockMissingInfoItems);
  }, [activeDoc]);

  const handleFixRecommendation = (id: string, severity: 'High' | 'Medium' | 'Low') => {
    setLoading(true);
    setTimeout(() => {
      // Remove recommendation
      setRecommendations(prev => prev.filter(r => r.id !== id));
      
      // Update missing info list if applicable
      if (id === 'REC-003') { // Tax ID recommendation
        setMissingInfo(prev => 
          prev.map(item => 
            item.field === 'Exporter EORI Number' 
              ? { ...item, status: 'Present', impact: 'Verified' } 
              : item
          )
        );
      } else if (id === 'REC-001') { // End-Use Statement
        setMissingInfo(prev => 
          prev.map(item => 
            item.field === 'Dual-Use License Key' 
              ? { ...item, status: 'Present', impact: 'Verified' } 
              : item
          )
        );
      }

      // Boost compliance score
      const scoreBoost = severity === 'High' ? 4 : severity === 'Medium' ? 2 : 1;
      setScore(prev => Math.min(prev + scoreBoost, 100));
      setLoading(false);
    }, 600);
  };

  // Compute overall risk status
  const getRiskStatus = (scoreValue: number) => {
    if (scoreValue >= 90) return { label: 'Low Risk', color: 'text-tertiary', bg: 'bg-tertiary/10', border: 'border-tertiary/20' };
    if (scoreValue >= 75) return { label: 'Medium Risk', color: 'text-secondary', bg: 'bg-secondary/10', border: 'border-secondary/20' };
    return { label: 'High Risk', color: 'text-error', bg: 'bg-error/10', border: 'border-error/20' };
  };

  const riskStatus = getRiskStatus(score);
  const strokeDashoffset = 283 - (283 * score) / 100;

  return (
    <div className="flex flex-col gap-lg animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <div className="flex items-center gap-xs text-secondary font-label-sm text-label-sm font-semibold uppercase tracking-wider mb-1">
            <FileCheck size={12} /> Compliance Engine v4.2
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">Compliance Analyzer</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Auditing <span className="text-primary font-medium">{activeDoc.name}</span> for regulatory issues, embargo rules, and missing declaration files.
          </p>
        </div>
        <button 
          onClick={() => onNavigate('documents')}
          className="px-md py-sm rounded bg-surface-container border border-white/10 text-on-surface font-label-sm text-label-sm hover:bg-white/5 transition-colors cursor-pointer"
        >
          Select Another Document
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Left Side: Score Widget & Missing Info */}
        <div className="flex flex-col gap-lg lg:col-span-1">
          {/* Gauge Widget */}
          <div className="glass-card rounded-xl p-lg flex flex-col items-center justify-center text-center relative overflow-hidden h-72">
            {loading && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-xs flex items-center justify-center z-10 animate-fadeIn">
                <div className="flex flex-col items-center gap-sm">
                  <span className="animate-spin text-primary">•••</span>
                  <span className="font-label-sm text-label-sm text-primary">Recalculating Score...</span>
                </div>
              </div>
            )}
            <span className="font-label-sm text-label-sm text-on-surface-variant mb-md">Overall Score</span>
            
            <div className="relative w-32 h-32 flex items-center justify-center mb-md">
              <svg className="radial-progress w-full h-full" viewBox="0 0 100 100">
                <circle className="radial-bg" cx="50" cy="50" fill="none" r="45" strokeWidth="8" />
                <circle 
                  className="radial-val" 
                  cx="50" 
                  cy="50" 
                  fill="none" 
                  r="45" 
                  strokeLinecap="round" 
                  strokeWidth="8" 
                  style={{
                    strokeDashoffset: strokeDashoffset,
                    stroke: score >= 90 ? '#4cd7f6' : score >= 75 ? '#b4c5ff' : '#ffb4ab'
                  }}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-headline-xl text-headline-xl text-on-surface leading-none">{score}</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-xs">/100</span>
              </div>
            </div>

            <div className={`font-label-sm text-label-sm px-3 py-1 rounded-full border ${riskStatus.color} ${riskStatus.bg} ${riskStatus.border} flex items-center gap-xs font-semibold`}>
              {score >= 90 ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
              {riskStatus.label}
            </div>
          </div>

          {/* Missing Info Panel */}
          <div className="glass-card rounded-xl p-lg flex flex-col flex-1">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Compliance Checklist</h3>
            <div className="space-y-md">
              {missingInfo.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start border-b border-white/5 pb-sm last:border-0 last:pb-0">
                  <div>
                    <h4 className="font-label-md text-label-md text-on-surface flex items-center gap-xs">
                      {item.field}
                      {item.status === 'Missing' && <AlertCircle size={14} className="text-error" />}
                      {item.status === 'Optional' && <Info size={14} className="text-secondary" />}
                      {item.status === 'Present' && <CheckCircle size={14} className="text-tertiary" />}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px] mt-0.5">{item.description}</p>
                    <span className="font-label-sm text-label-sm text-on-surface-variant text-[11px] block mt-1">Impact: {item.impact}</span>
                  </div>
                  <span className={`font-label-sm text-label-sm px-1.5 py-0.5 rounded ${
                    item.status === 'Missing' ? 'bg-error/10 text-error' :
                    item.status === 'Optional' ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Recommendations & Risk Explanations */}
        <div className="lg:col-span-2 flex flex-col gap-lg">
          {/* Recommendations Area */}
          <div className="glass-card rounded-xl p-lg flex flex-col min-h-[300px]">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Actionable Recommendations</h3>
            {recommendations.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-lg">
                <CheckCircle className="text-tertiary mb-sm animate-bounce" size={36} />
                <h4 className="font-headline-md text-headline-md text-on-surface mb-xs">Perfect Compliance Achieved</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[320px]">
                  All critical items have been resolved. This transaction is safe for execution.
                </p>
              </div>
            ) : (
              <div className="space-y-sm flex-1 overflow-y-auto">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="p-md rounded bg-surface-container/50 border border-white/5 hover:border-primary/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-md">
                    <div className="max-w-[450px]">
                      <div className="flex items-center gap-sm">
                        <span className={`font-label-sm text-label-sm px-2 py-0.5 rounded ${
                          rec.severity === 'High' ? 'bg-error/20 text-error' :
                          rec.severity === 'Medium' ? 'bg-secondary/20 text-secondary' : 'bg-tertiary/20 text-tertiary'
                        }`}>
                          {rec.severity} Severity
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-mono text-[11px]">{rec.id}</span>
                      </div>
                      <h4 className="font-label-md text-label-md text-on-surface font-semibold mt-sm mb-xs">{rec.title}</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px]">{rec.description}</p>
                    </div>
                    <button 
                      onClick={() => handleFixRecommendation(rec.id, rec.severity)}
                      className="px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-fixed-dim transition-colors font-label-sm text-label-sm font-semibold flex items-center gap-xs cursor-pointer md:mt-0 mt-sm"
                    >
                      {rec.action}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Risk Factors Explanation */}
          <div className="glass-card rounded-xl p-lg flex flex-col">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Triggered Risk Explanations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              {mockRiskExplanations.map((exp, idx) => (
                <div key={idx} className="p-md rounded bg-surface-container/50 border border-white/5 hover:border-primary/25 transition-colors flex flex-col justify-between min-h-[160px]">
                  <div>
                    <div className="flex justify-between items-start mb-sm">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider max-w-[80px]">Factor</span>
                      <span className={`font-label-sm text-label-sm font-semibold ${
                        exp.riskScore >= 75 ? 'text-error' : exp.riskScore >= 40 ? 'text-secondary' : 'text-tertiary'
                      }`}>
                        Score: {exp.riskScore}
                      </span>
                    </div>
                    <h4 className="font-label-md text-label-md text-on-surface font-semibold mb-xs truncate">{exp.factor}</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-[12px] leading-relaxed">{exp.description}</p>
                  </div>
                  <a className="font-label-sm text-label-sm text-primary hover:text-tertiary transition-colors flex items-center gap-xs mt-md cursor-pointer" href="#">
                    View Ruleset <HelpCircle size={12} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
