import React from 'react';
import { ArrowRight, ShieldCheck, Cpu, Network, Bot, BarChart3, Star } from 'lucide-react';

export const Landing: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-background text-on-background relative overflow-hidden font-sans">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[20%] w-[40%] h-[30%] bg-primary/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="flex justify-between items-center px-xl py-lg max-w-[1280px] mx-auto border-b border-outline/30">
        <div className="flex items-center gap-sm">
          <img src="/logo.png" alt="TRADESPHERE Logo" className="w-8 h-8 rounded object-cover shadow-[0_0_15px_rgba(0,102,255,0.4)]" />
          <div>
            <h1 className="font-sans text-[20px] font-bold text-white tracking-tight leading-none">TRADESPHERE</h1>
            <p className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider mt-1">Enterprise Intelligence</p>
          </div>
        </div>
        <div className="flex gap-md items-center">
          <button 
            onClick={() => onNavigate('signin')}
            className="text-body-md font-body-md text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            Sign In
          </button>
          <button 
            onClick={() => onNavigate('signup')}
            className="px-md py-sm bg-primary text-on-primary rounded font-label-md text-label-md hover:bg-primary/95 transition-all cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-36 px-md max-w-[1024px] mx-auto text-center flex flex-col items-center animate-fadeIn">
        <div className="inline-block px-sm py-1 rounded bg-surface-container border border-outline mb-md font-label-sm text-label-sm text-primary flex items-center gap-xs">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> v2.0 Enterprise Intelligence Release
        </div>
        <h2 className="font-display-lg text-[48px] md:text-[64px] font-bold text-white leading-tight mb-md tracking-tight">
          Trade Intelligence.<br /> 
          <span className="text-primary">Compliance Simplified.</span>
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[672px] mb-xl">
          Transform complex trade documentation into actionable compliance insights with audit-grade security and intelligence.
        </p>
        <div className="flex gap-md">
          <button 
            onClick={() => onNavigate('signup')}
            className="px-xl py-md bg-primary text-on-primary rounded font-label-lg text-label-lg hover:bg-primary/90 transition-all cursor-pointer flex items-center gap-sm shadow-lg"
          >
            Get Started <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => onNavigate('signin')}
            className="px-xl py-md bg-surface-container border border-outline text-on-surface rounded font-label-lg text-label-lg hover:border-primary transition-all cursor-pointer"
          >
            Sign In
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-md bg-surface/30 border-y border-outline/30 backdrop-blur-sm relative">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-xl">
            <h3 className="font-headline-lg text-headline-lg font-bold text-white mb-sm">Enterprise Intelligence Modules</h3>
            <p className="font-body-md text-on-surface-variant max-w-[576px] mx-auto">Comprehensive toolkit designed to protect your global supply chain and audit readiness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {[
              { icon: <Cpu />, title: 'Document Intelligence', desc: 'Instantly extract entities, line items, and terms from invoices and POs with precision extraction engines.', color: 'text-primary' },
              { icon: <ShieldCheck />, title: 'Compliance Analyzer', desc: 'Auto-verify HTS codes, ECCNs, and dual-use goods against global trade regulations and entity lists.', color: 'text-white' },
              { icon: <Network />, title: 'Trade Network Mapping', desc: 'Map hidden relationships between suppliers, forwarders, and logistics to expose hidden compliance risks.', color: 'text-primary' },
              { icon: <Bot />, title: 'Intelligence Assistant', desc: 'Query trade codes, sanctions, and export restrictions directly inside the workspace.', color: 'text-primary' },
              { icon: <BarChart3 />, title: 'Automated Reports', desc: 'Generate executive summaries and structured transaction audits with a single click.', color: 'text-white' }
            ].map((f, i) => (
              <div key={i} className="glass-card rounded p-lg hover:border-primary/50 transition-all group cursor-default">
                <div className={`w-12 h-12 rounded bg-surface-container border border-outline flex items-center justify-center mb-md group-hover:scale-105 transition-transform ${f.color}`}>
                  {f.icon}
                </div>
                <h4 className="font-headline-sm font-semibold text-white mb-sm">{f.title}</h4>
                <p className="font-body-sm text-on-surface-variant">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-md max-w-[1280px] mx-auto">
        <div className="text-center mb-xl">
          <h3 className="font-headline-lg text-headline-lg font-bold text-white mb-sm">Operation Pipeline</h3>
          <p className="font-body-md text-on-surface-variant max-w-[576px] mx-auto">Seamless integration into your existing global compliance workflow.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-md relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-outline -z-10 hidden md:block"></div>
          
          {[
            'Document Ingestion',
            'Entity Extraction',
            'Compliance Analysis',
            'Risk Diagnostics',
            'Executive Reporting'
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-md bg-background px-sm">
              <div className="w-12 h-12 rounded-full bg-surface border border-outline text-white font-bold flex items-center justify-center hover:border-primary transition-colors">
                {i + 1}
              </div>
              <p className="font-label-md text-label-md text-white font-semibold max-w-[120px]">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 px-md border-y border-outline/30 bg-surface/20">
        <div className="max-w-[1024px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-xl text-center">
          <div>
            <h4 className="font-display-lg text-[48px] font-bold text-white mb-xs">4.2M+</h4>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Documents Processed</p>
          </div>
          <div>
            <h4 className="font-display-lg text-[48px] font-bold text-primary mb-xs">18M+</h4>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Compliance Checks</p>
          </div>
          <div>
            <h4 className="font-display-lg text-[48px] font-bold text-white mb-xs">120K+</h4>
            <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Risk Alerts Resolved</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-md max-w-[1280px] mx-auto">
        <div className="text-center mb-xl">
          <h3 className="font-headline-lg text-headline-lg font-bold text-white mb-sm">Trusted by Industry Experts</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded p-lg border border-outline hover:border-primary/20 transition-all">
              <div className="flex text-primary mb-md">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="font-body-md text-white italic mb-lg">
                "TRADESPHERE completely automated our HTS classification and OFAC screening processes. We reduced compliance review times by 85% in the first month."
              </p>
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded bg-surface-container border border-outline"></div>
                <div>
                  <p className="font-label-sm font-semibold text-white">Director of Global Trade</p>
                  <p className="font-body-sm text-[12px] text-on-surface-variant">Fortune 500 Manufacturer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-lg border-t border-outline px-xl text-center md:text-left flex flex-col md:flex-row justify-between items-center text-on-surface-variant font-body-sm bg-background">
        <p>&copy; 2026 TRADESPHERE. All rights reserved.</p>
        <div className="flex gap-lg mt-sm md:mt-0">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
        </div>
      </footer>
    </div>
  );
};
