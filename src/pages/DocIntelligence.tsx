import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Copy, 
  Check, 
  ArrowRight, 
  FileText, 
  HelpCircle, 
  TrendingUp, 
  Sparkles,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import type { UploadedDocument } from '../data/mockData';

interface DocIntelligenceProps {
  document: UploadedDocument | null;
  onNavigate: (page: string) => void;
}

export const DocIntelligence: React.FC<DocIntelligenceProps> = ({ document, onNavigate }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (document) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 800);
      return () => clearTimeout(timer);
    }
  }, [document]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!document) {
    return (
      <div className="flex flex-col items-center justify-center p-xl min-h-[400px] text-center animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant mb-md border border-white/5">
          <FileText size={24} />
        </div>
        <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">No Document Selected</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[384px] mb-lg">
          Select an analyzed document from the Upload Center to view its extracted intelligence.
        </p>
        <button 
          onClick={() => onNavigate('documents')}
          className="px-md py-sm rounded bg-primary text-on-primary font-label-sm text-label-sm font-semibold hover:bg-primary-fixed-dim transition-colors flex items-center gap-xs cursor-pointer bloom-primary"
        >
          Go to Upload Center
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  const info = document.extractedInfo;

  return (
    <div className="flex flex-col gap-lg animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <div className="flex items-center gap-xs text-primary font-label-sm text-label-sm font-semibold uppercase tracking-wider mb-1">
            <Sparkles size={12} /> Sentinel OCR Engine
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">{document.name}</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Extracted metadata and AI synthesis for invoice audit.
          </p>
        </div>
        <div className="flex gap-sm">
          <button 
            onClick={() => onNavigate('compliance')}
            className="px-md py-sm rounded bg-gradient-to-r from-primary to-tertiary text-surface font-label-sm text-label-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-xs cursor-pointer bloom-primary"
          >
            Run Compliance Analyzer
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-xl h-96">
          <RefreshCw className="text-primary animate-spin mb-md" size={36} />
          <h4 className="font-headline-md text-headline-md text-on-surface mb-xs">Extracting Intelligence...</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Sentinel LLM is scanning document structures and reconciling tables.</p>
        </div>
      ) : !info ? (
        <div className="glass-card rounded-xl p-xl flex flex-col items-center justify-center text-center">
          <AlertCircle className="text-error mb-sm animate-pulse" size={36} />
          <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">Extraction Failed</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[384px] mb-md">
            This document returned parsing errors. Please re-upload a clear copy.
          </p>
          <button 
            onClick={() => onNavigate('documents')}
            className="px-md py-sm rounded bg-surface-container border border-white/10 text-on-surface hover:bg-white/5 font-label-sm text-label-sm cursor-pointer"
          >
            Re-upload
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {/* Left Area (Structured Cards Grid) */}
          <div className="lg:col-span-2 flex flex-col gap-lg">
            <h3 className="font-headline-md text-headline-md text-on-surface">Extracted Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* Company Name */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-xs">
                  Company Name <HelpCircle size={12} className="opacity-50" />
                </span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md truncate">
                  {info.companyName}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.companyName, 'company')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'company' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Invoice Number */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Invoice Number</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md tracking-wider">
                  {info.invoiceNumber}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.invoiceNumber, 'invNum')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'invNum' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Amount */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Total Amount</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md text-tertiary">
                  {info.amount}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.amount, 'amount')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'amount' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Currency */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Currency</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md">
                  {info.currency}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.currency, 'currency')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'currency' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Tax ID */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Tax ID / EORI</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md tracking-wider">
                  {info.taxId}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.taxId, 'taxId')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'taxId' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Country */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Country of Origin</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-md">
                  {info.country}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.country, 'country')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'country' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Invoice Date */}
              <div className="glass-card rounded-xl p-md flex flex-col justify-between hover:border-primary/20 transition-colors relative group md:col-span-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant">Invoice Date</span>
                <span className="font-body-lg text-body-lg text-on-surface font-semibold mt-sm mb-sm">
                  {info.invoiceDate}
                </span>
                <button 
                  onClick={() => copyToClipboard(info.invoiceDate, 'invDate')}
                  className="absolute top-2 right-2 p-1 text-on-surface-variant hover:text-primary transition-colors hover:bg-white/5 rounded opacity-0 group-hover:opacity-100 cursor-pointer"
                >
                  {copiedField === 'invDate' ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column (AI Summary) */}
          <div className="flex flex-col gap-md">
            <h3 className="font-headline-md text-headline-md text-on-surface">AI Synthesis</h3>
            <div className="glass-card rounded-xl p-lg flex flex-col flex-1 border-t-2 border-t-tertiary relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              <div className="flex items-center gap-sm mb-md z-10">
                <div className="w-8 h-8 rounded bg-gradient-to-r from-tertiary to-primary flex items-center justify-center text-surface bloom-primary">
                  <Bot size={18} />
                </div>
                <h4 className="font-headline-md text-headline-md text-transparent text-gradient font-bold">Sentinel Summary</h4>
              </div>
              <p className="font-body-md text-body-md text-on-surface mb-lg leading-relaxed z-10">
                {info.aiSummary}
              </p>
              <div className="mt-auto z-10 space-y-sm">
                <div className="flex items-center gap-sm p-sm rounded bg-white/5 border border-white/5">
                  <TrendingUp size={16} className="text-tertiary" />
                  <span className="font-body-sm text-body-sm text-on-surface-variant">OCR Confidence Index: 99.4%</span>
                </div>
                <button 
                  onClick={() => onNavigate('compliance')}
                  className="w-full py-sm rounded bg-gradient-to-r from-primary to-secondary text-on-primary font-label-md text-label-md font-semibold hover:opacity-90 transition-opacity flex justify-center items-center gap-xs cursor-pointer bloom-primary"
                >
                  Verify Compliance Risks
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
