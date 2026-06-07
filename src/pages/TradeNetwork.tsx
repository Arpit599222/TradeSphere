import React, { useState } from 'react';
import { Network, Search, Globe, Ship, Info, ZoomIn, ZoomOut, Crosshair, MapPin, FileText, Receipt, User, ShieldAlert, CheckCircle } from 'lucide-react';

interface NetworkNode {
  id: string;
  type: 'Supplier' | 'Importer' | 'Country' | 'Document' | 'Transaction';
  label: string;
  x: number;
  y: number;
  status?: 'Safe' | 'Review' | 'Flagged';
  details?: string;
}

interface NetworkLink {
  source: string;
  target: string;
  type: string;
  animated?: boolean;
}

const mockNodes: NetworkNode[] = [
  // Countries
  { id: 'C-UAE', type: 'Country', label: 'UAE (Hub)', x: 50, y: 50, details: 'Major transshipment hub. Recent OFAC watchlists active.' },
  { id: 'C-CHN', type: 'Country', label: 'China', x: 20, y: 30, details: 'Origin country for electronics manufacturing.' },
  { id: 'C-DEU', type: 'Country', label: 'Germany', x: 80, y: 30, details: 'Destination country.' },
  
  // Suppliers
  { id: 'S-1', type: 'Supplier', label: 'Shenzhen Aero', x: 20, y: 50, status: 'Flagged', details: 'Flagged for potential military end-use tech.' },
  { id: 'S-2', type: 'Supplier', label: 'Emirates Fwd', x: 50, y: 70, status: 'Review', details: 'Logistics forwarder. Pending UBO verification.' },
  
  // Importers
  { id: 'I-1', type: 'Importer', label: 'Apex Indus.', x: 80, y: 50, status: 'Safe', details: 'Verified EU importer. Tier 1 compliance.' },
  
  // Transactions
  { id: 'T-1', type: 'Transaction', label: 'TX-90231', x: 35, y: 40, status: 'Flagged', details: 'Value: $145,000. HTS: 8411.91. Requires export license.' },
  { id: 'T-2', type: 'Transaction', label: 'TX-90232', x: 65, y: 40, status: 'Safe', details: 'Value: $82,400. Standard industrial parts.' },
  
  // Documents
  { id: 'D-1', type: 'Document', label: 'INV-2026', x: 35, y: 25, status: 'Review', details: 'Missing ECCN classification.' },
];

const mockLinks: NetworkLink[] = [
  { source: 'S-1', target: 'C-CHN', type: 'Located In' },
  { source: 'I-1', target: 'C-DEU', type: 'Located In' },
  { source: 'S-2', target: 'C-UAE', type: 'Located In' },
  { source: 'S-1', target: 'T-1', type: 'Initiated', animated: true },
  { source: 'T-1', target: 'S-2', type: 'Routed Through', animated: true },
  { source: 'S-2', target: 'T-2', type: 'Routed Through', animated: true },
  { source: 'T-2', target: 'I-1', type: 'Received By', animated: true },
  { source: 'D-1', target: 'T-1', type: 'Attached To' },
];

const getNodeIcon = (type: string, status?: string) => {
  switch (type) {
    case 'Country': return <MapPin size={20} className="text-primary" />;
    case 'Supplier': return status === 'Flagged' ? <ShieldAlert size={18} className="text-error" /> : <Ship size={18} className="text-white" />;
    case 'Importer': return <User size={18} className="text-white" />;
    case 'Document': return <FileText size={18} className="text-on-surface-variant" />;
    case 'Transaction': return <Receipt size={18} className="text-on-surface-variant" />;
    default: return <Globe size={18} />;
  }
};

const getNodeColorClass = (type: string, status?: string) => {
  if (status === 'Flagged') return 'bg-[#1a0c0c] border-error/50';
  if (status === 'Review') return 'bg-[#1c1a12] border-outline-variant';
  if (status === 'Safe') return 'bg-[#0c1a12] border-primary/20';
  if (type === 'Country') return 'bg-surface border-primary/30';
  if (type === 'Document') return 'bg-surface-container border-outline';
  return 'bg-surface border-outline';
};

export const TradeNetwork: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2.5));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleResetZoom = () => setZoom(1);

  const filteredNodes = mockNodes.filter(n => n.label.toLowerCase().includes(search.toLowerCase()) || n.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col gap-lg animate-fadeIn h-[calc(100vh-140px)] text-white">
      {/* Title */}
      <div className="pb-md border-b border-outline">
        <h2 className="font-headline-lg text-headline-lg text-white font-bold flex items-center gap-xs">
          <Network className="text-primary" /> Trade Network Intelligence
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
          Interactive graph mapping node networks, entities, and route connections.
        </p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-lg min-h-0">
        {/* Graph Viewport */}
        <div className="flex-1 glass-card rounded border border-outline relative overflow-hidden flex flex-col shadow-2xl bg-black">
          {/* Controls Bar */}
          <div className="absolute top-md left-md right-md flex justify-between items-start z-10 pointer-events-none">
            <div className="flex flex-col gap-sm pointer-events-auto">
              <div className="flex items-center bg-surface border border-outline rounded px-sm py-xs w-64 focus-within:border-primary shadow-lg">
                <Search size={16} className="text-on-surface-variant mr-sm" />
                <input 
                  type="text" 
                  placeholder="Search nodes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-body-sm font-body-sm text-white w-full placeholder:text-on-surface-variant/40 outline-none"
                />
              </div>
              <div className="flex gap-xs bg-surface border border-outline rounded p-xs shadow-lg w-fit">
                <button onClick={handleZoomIn} className="p-xs rounded hover:bg-white/10 text-white transition-colors cursor-pointer"><ZoomIn size={16} /></button>
                <button onClick={handleResetZoom} className="p-xs rounded hover:bg-white/10 text-white transition-colors cursor-pointer"><Crosshair size={16} /></button>
                <button onClick={handleZoomOut} className="p-xs rounded hover:bg-white/10 text-white transition-colors cursor-pointer"><ZoomOut size={16} /></button>
              </div>
            </div>

            <div className="bg-surface border border-outline rounded p-sm shadow-lg pointer-events-auto flex flex-col gap-xs font-label-sm text-[10px]">
              <div className="flex items-center gap-xs"><div className="w-3 h-3 rounded-full bg-[#1a0c0c] border border-error/50"></div> Flagged Risk</div>
              <div className="flex items-center gap-xs"><div className="w-3 h-3 rounded-full bg-[#1c1a12] border border-outline-variant"></div> Manual Review</div>
              <div className="flex items-center gap-xs"><div className="w-3 h-3 rounded-full bg-[#0c1a12] border border-primary/20"></div> Verified Safe</div>
            </div>
          </div>

          {/* Graph SVG Area */}
          <div className="flex-1 bg-black relative overflow-hidden cursor-move">
            <svg 
              className="w-full h-full" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="xMidYMid slice"
              style={{ transform: `scale(${zoom})`, transition: 'transform 0.3s ease-out' }}
              onClick={() => setSelectedNode(null)}
            >
              <defs>
                <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="rgba(255,255,255,0.15)" />
                </marker>
                <marker id="arrowhead-animated" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#0066ff" />
                </marker>
              </defs>

              {/* Render Links */}
              {mockLinks.map((link, i) => {
                const sourceNode = mockNodes.find(n => n.id === link.source);
                const targetNode = mockNodes.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;
                
                const isAnimated = link.animated;
                return (
                  <g key={`link-${i}`}>
                    <line 
                      x1={sourceNode.x} y1={sourceNode.y} 
                      x2={targetNode.x} y2={targetNode.y} 
                      stroke={isAnimated ? "#0066ff" : "rgba(255,255,255,0.1)"} 
                      strokeWidth={isAnimated ? "0.4" : "0.2"} 
                      markerEnd={isAnimated ? "url(#arrowhead-animated)" : "url(#arrowhead)"}
                    />
                    {isAnimated && (
                      <circle r="0.6" fill="#0066ff">
                        <animateMotion 
                          dur="4s" 
                          repeatCount="indefinite" 
                          path={`M ${sourceNode.x} ${sourceNode.y} L ${targetNode.x} ${targetNode.y}`} 
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Render HTML Nodes overlaying SVG */}
            <div className="absolute inset-0 pointer-events-none" style={{ transform: `scale(${zoom})`, transition: 'transform 0.3s ease-out', transformOrigin: 'center' }}>
              {filteredNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const opacity = search && !node.label.toLowerCase().includes(search.toLowerCase()) && !node.id.toLowerCase().includes(search.toLowerCase()) ? 'opacity-20' : 'opacity-100';
                
                return (
                  <div 
                    key={node.id}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer transition-all ${opacity} hover:scale-105 z-20`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    onClick={(e) => { e.stopPropagation(); setSelectedNode(node); }}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border backdrop-blur-md transition-all ${getNodeColorClass(node.type, node.status)} ${isSelected ? 'border-primary ring-2 ring-primary/30' : ''}`}>
                      {getNodeIcon(node.type, node.status)}
                    </div>
                    <div className="mt-1 px-2 py-0.5 rounded bg-surface border border-outline text-center shadow-lg">
                      <p className="font-label-sm text-[10px] text-white font-semibold whitespace-nowrap">{node.label}</p>
                      <p className="font-mono text-[8px] text-on-surface-variant uppercase">{node.type}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className={`lg:w-80 glass-card rounded border border-outline p-lg flex flex-col transition-all duration-300 ${selectedNode ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0 lg:hidden'}`}>
          {selectedNode ? (
            <div className="animate-fadeIn h-full flex flex-col">
              <div className="flex items-start justify-between mb-md border-b border-outline pb-md">
                <div className="flex items-center gap-sm">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${getNodeColorClass(selectedNode.type, selectedNode.status)}`}>
                    {getNodeIcon(selectedNode.type, selectedNode.status)}
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-white font-bold">{selectedNode.label}</h3>
                    <p className="font-mono text-[10px] text-on-surface-variant uppercase">{selectedNode.id} • {selectedNode.type}</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-md">
                <div>
                  <h4 className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-xs">Status Profile</h4>
                  {selectedNode.status ? (
                    <div className={`inline-flex items-center gap-xs px-2 py-1 rounded text-[12px] font-semibold ${
                      selectedNode.status === 'Safe' ? 'bg-[#0c1a12] text-primary border border-primary/20' :
                      selectedNode.status === 'Review' ? 'bg-[#1c1a12] text-on-surface-variant border border-outline' :
                      'bg-[#1a0c0c] text-error border border-error/20'
                    }`}>
                      {selectedNode.status === 'Flagged' && <ShieldAlert size={14} />}
                      {selectedNode.status === 'Safe' && <CheckCircle size={14} />}
                      {selectedNode.status}
                    </div>
                  ) : (
                    <span className="text-white text-[13px]">N/A</span>
                  )}
                </div>

                <div>
                  <h4 className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-xs">Intelligence Detail</h4>
                  <p className="font-body-sm text-[13px] text-white leading-relaxed">
                    {selectedNode.details}
                  </p>
                </div>

                <div>
                  <h4 className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider mb-xs">Direct Connections</h4>
                  <div className="space-y-xs max-h-48 overflow-y-auto pr-xs">
                    {mockLinks.filter(l => l.source === selectedNode.id || l.target === selectedNode.id).map((link, idx) => {
                      const isSource = link.source === selectedNode.id;
                      const connectedNodeId = isSource ? link.target : link.source;
                      const connectedNode = mockNodes.find(n => n.id === connectedNodeId);
                      
                      return (
                        <div key={idx} className="p-xs rounded bg-surface border border-outline flex justify-between items-center cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setSelectedNode(connectedNode || null)}>
                          <div className="flex items-center gap-xs">
                            <span className="text-on-surface-variant text-[10px]">{isSource ? 'Out' : 'In'}</span>
                            <span className="font-label-sm text-[12px] text-white">{connectedNode?.label}</span>
                          </div>
                          <span className="font-mono text-[9px] text-on-surface-variant">{link.type}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
              
              <div className="pt-md border-t border-outline mt-auto">
                <button className="w-full py-sm bg-primary text-white rounded hover:bg-primary/95 transition-all font-label-sm text-label-sm cursor-pointer">
                  Run Full Audit
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-on-surface-variant opacity-50">
              <Info size={32} className="mb-sm" />
              <p className="font-body-sm">Select a node in the graph to view intelligence details and relationship data.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
