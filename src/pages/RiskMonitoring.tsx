import React, { useState } from 'react';
import { Receipt, Search, Filter, ShieldAlert, CheckCircle, Activity, Globe, MoreVertical, ChevronDown } from 'lucide-react';

interface Transaction {
  id: string;
  entity: string;
  amount: string;
  country: string;
  flag: string;
  date: string;
  status: 'Active' | 'Completed' | 'Flagged';
  risk: 'Low' | 'Medium' | 'High';
}

const mockTransactions: Transaction[] = [
  { id: 'TX-90231', entity: 'Shenzhen AeroParts', amount: '$145,000', country: 'China', flag: '🇨🇳', date: 'Oct 14, 2026', status: 'Flagged', risk: 'High' },
  { id: 'TX-90232', entity: 'Apex Industrial', amount: '$82,400', country: 'Germany', flag: '🇩🇪', date: 'Oct 14, 2026', status: 'Active', risk: 'Low' },
  { id: 'TX-90233', entity: 'Global Foundry', amount: '$2,100,000', country: 'Germany', flag: '🇩🇪', date: 'Oct 13, 2026', status: 'Completed', risk: 'Medium' },
  { id: 'TX-90234', entity: 'Zephyr Tech', amount: '$14,500', country: 'United States', flag: '🇺🇸', date: 'Oct 12, 2026', status: 'Active', risk: 'Low' },
  { id: 'TX-90235', entity: 'Rotterdam Logistics', amount: '$430,000', country: 'Netherlands', flag: '🇳🇱', date: 'Oct 12, 2026', status: 'Completed', risk: 'Low' },
  { id: 'TX-90236', entity: 'Pacific Marine Transits', amount: '$89,000', country: 'Singapore', flag: '🇸🇬', date: 'Oct 11, 2026', status: 'Flagged', risk: 'High' },
  { id: 'TX-90237', entity: 'Emirates Forwarding', amount: '$55,000', country: 'UAE', flag: '🇦🇪', date: 'Oct 10, 2026', status: 'Active', risk: 'Medium' },
];

export const RiskMonitoring: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Completed' | 'Flagged'>('All');
  const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');

  const filteredData = mockTransactions.filter(tx => {
    const matchSearch = tx.entity.toLowerCase().includes(searchTerm.toLowerCase()) || tx.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'All' ? true : tx.status === statusFilter;
    const matchRisk = riskFilter === 'All' ? true : tx.risk === riskFilter;
    return matchSearch && matchStatus && matchRisk;
  });

  return (
    <div className="flex flex-col gap-lg animate-fadeIn h-[calc(100vh-140px)]">
      {/* Title */}
      <div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold flex items-center gap-xs">
          <Receipt className="text-primary" /> Transaction Monitoring
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Real-time oversight of global trade transactions, entity verifications, and compliance holds.
        </p>
      </div>

      {/* Animated Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
        <div className="glass-card rounded-xl p-md border border-white/5 border-l-2 border-l-primary flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Globe size={20} />
          </div>
          <div>
            <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">Total Volume</p>
            <h4 className="font-headline-sm text-on-surface font-bold">$14.2M</h4>
          </div>
        </div>
        <div className="glass-card rounded-xl p-md border border-white/5 border-l-2 border-l-tertiary flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary">
            <Activity size={20} />
          </div>
          <div>
            <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">Active Reviews</p>
            <h4 className="font-headline-sm text-on-surface font-bold animate-pulse">142</h4>
          </div>
        </div>
        <div className="glass-card rounded-xl p-md border border-white/5 border-l-2 border-l-error flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center text-error">
            <ShieldAlert size={20} />
          </div>
          <div>
            <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">Flagged TXs</p>
            <h4 className="font-headline-sm text-on-surface font-bold">12</h4>
          </div>
        </div>
        <div className="glass-card rounded-xl p-md border border-white/5 border-l-2 border-l-secondary flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wider">Cleared Today</p>
            <h4 className="font-headline-sm text-on-surface font-bold">84</h4>
          </div>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="flex-1 glass-card rounded-xl border border-white/5 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="p-md border-b border-white/5 bg-surface-container-high/30 flex flex-wrap gap-md justify-between items-center">
          <div className="flex items-center bg-surface-container border border-white/10 rounded-lg px-md py-xs w-72 focus-within:border-primary transition-all">
            <Search size={16} className="text-on-surface-variant mr-sm" />
            <input 
              type="text" 
              placeholder="Search by ID or Entity..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none focus:ring-0 text-body-sm font-body-sm text-on-surface w-full placeholder:text-on-surface-variant/40"
            />
          </div>

          <div className="flex items-center gap-sm">
            <div className="relative">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="appearance-none bg-surface-container border border-white/10 rounded-lg py-xs pl-md pr-xl text-body-sm font-body-sm text-on-surface focus:border-primary outline-none cursor-pointer"
              >
                <option value="All">Status: All</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Flagged">Flagged</option>
              </select>
              <ChevronDown size={14} className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>

            <div className="relative">
              <select 
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value as any)}
                className="appearance-none bg-surface-container border border-white/10 rounded-lg py-xs pl-md pr-xl text-body-sm font-body-sm text-on-surface focus:border-primary outline-none cursor-pointer"
              >
                <option value="All">Risk: All</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              <ChevronDown size={14} className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>

            <button className="p-xs rounded bg-surface-container border border-white/10 text-on-surface hover:bg-white/5 transition-colors cursor-pointer">
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high/20 sticky top-0 backdrop-blur-md z-10">
              <tr className="border-b border-white/10 text-on-surface-variant text-label-sm font-label-sm uppercase tracking-wider">
                <th className="py-sm px-md font-medium">Transaction ID</th>
                <th className="py-sm px-md font-medium">Entity & Origin</th>
                <th className="py-sm px-md font-medium">Date</th>
                <th className="py-sm px-md font-medium">Amount</th>
                <th className="py-sm px-md font-medium">Status</th>
                <th className="py-sm px-md font-medium">Risk Profile</th>
                <th className="py-sm px-md font-medium"></th>
              </tr>
            </thead>
            <tbody className="text-body-sm text-on-surface font-body-sm">
              {filteredData.length > 0 ? (
                filteredData.map((tx) => (
                  <tr key={tx.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <td className="py-md px-md font-mono text-primary font-semibold">{tx.id}</td>
                    <td className="py-md px-md">
                      <div className="flex items-center gap-xs">
                        <span className="text-lg" title={tx.country}>{tx.flag}</span>
                        <span className="font-semibold">{tx.entity}</span>
                      </div>
                    </td>
                    <td className="py-md px-md text-on-surface-variant">{tx.date}</td>
                    <td className="py-md px-md font-mono">{tx.amount}</td>
                    <td className="py-md px-md">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                        tx.status === 'Completed' ? 'bg-tertiary/10 text-tertiary' :
                        tx.status === 'Active' ? 'bg-secondary/10 text-secondary' :
                        'bg-error/10 text-error'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-md px-md">
                      <div className="flex items-center gap-xs">
                        <span className={`w-2 h-2 rounded-full ${
                          tx.risk === 'Low' ? 'bg-tertiary' :
                          tx.risk === 'Medium' ? 'bg-secondary' : 'bg-error animate-pulse'
                        }`}></span>
                        <span>{tx.risk}</span>
                      </div>
                    </td>
                    <td className="py-md px-md text-right opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => { if(tx.status === 'Flagged') onNavigate('compliance'); }}
                        className="p-1 rounded text-on-surface-variant hover:bg-white/10 hover:text-primary transition-colors cursor-pointer"
                      >
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-xl text-on-surface-variant">
                    No transactions found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
