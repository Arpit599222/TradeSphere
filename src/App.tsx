import { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Receipt, 
  Network, 
  Bot, 
  BarChart3, 
  Settings as SettingsIcon, 
  Search, 
  Bell, 
  Menu, 
  X,
  LogOut
} from 'lucide-react';

// Pages
import { Dashboard } from './pages/Dashboard';
import { UploadCenter } from './pages/UploadCenter';
import { DocIntelligence } from './pages/DocIntelligence';
import { ComplianceAnalyzer } from './pages/ComplianceAnalyzer';
import { RiskMonitoring } from './pages/RiskMonitoring';
import { TradeNetwork } from './pages/TradeNetwork';
import { AIAssistant } from './pages/AIAssistant';
import { AIInsights } from './pages/AIInsights';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

// Auth & Public Pages
import { Landing } from './pages/Landing';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';

import type { UploadedDocument } from './data/mockData';

type Page = 
  | 'landing'
  | 'signin'
  | 'signup'
  | 'dashboard' 
  | 'documents' 
  | 'doc-intelligence'
  | 'compliance' 
  | 'transactions' 
  | 'trade-network' 
  | 'ai-assistant' 
  | 'ai-insights'
  | 'reports' 
  | 'settings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedDoc, setSelectedDoc] = useState<UploadedDocument | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [user, setUser] = useState<{ full_name: string; company_name: string; email: string; profile_picture?: string; uid?: string } | null>(null);
  
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('sentians_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed && parsed.email) {
          setUser(parsed);
          setIsAuthenticated(true);
          setCurrentPage('dashboard');
        }
      } catch (e) {
        console.error('Failed to parse stored user session:', e);
        localStorage.removeItem('sentians_user');
      }
    }
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateToPage = (pageStr: string) => {
    setCurrentPage(pageStr as Page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleLogin = (userData: { full_name: string; company_name: string; email: string; profile_picture?: string; uid?: string }) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('sentians_user');
    setUser(null);
    setIsAuthenticated(false);
    setProfileDropdownOpen(false);
    navigateToPage('landing');
  };

  // Render unauthenticated public pages
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-on-background font-sans antialiased overflow-x-hidden">
        {currentPage === 'landing' && <Landing onNavigate={navigateToPage} />}
        {currentPage === 'signin' && <SignIn onNavigate={navigateToPage} onLogin={handleLogin} />}
        {currentPage === 'signup' && <SignUp onNavigate={navigateToPage} onLogin={handleLogin} />}
      </div>
    );
  }

  // Render authenticated app pages
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={navigateToPage} />;
      case 'documents':
        return <UploadCenter onSelectDocument={setSelectedDoc} onNavigate={navigateToPage} />;
      case 'doc-intelligence':
        return <DocIntelligence document={selectedDoc} onNavigate={navigateToPage} />;
      case 'compliance':
        return <ComplianceAnalyzer document={selectedDoc} onNavigate={navigateToPage} />;
      case 'transactions':
        return <RiskMonitoring onNavigate={navigateToPage} />;
      case 'trade-network':
        return <TradeNetwork />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'ai-insights':
        return <AIInsights />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={navigateToPage} />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'documents', label: 'Documents', icon: <FileText size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <Receipt size={20} /> },
    { id: 'trade-network', label: 'Trade Network', icon: <Network size={20} /> },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <Bot size={20} /> },
    { id: 'ai-insights', label: 'AI Insights', icon: <BarChart3 size={20} /> },
    { id: 'reports', label: 'Reports', icon: <FileText size={20} /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon size={20} /> }
  ];

  return (
    <div className="min-h-screen bg-background text-on-background flex font-sans antialiased">
      {/* Desktop Left Sidebar Navigation */}
      <aside className="hidden md:flex flex-col h-screen fixed left-0 top-0 w-[280px] bg-surface border-r border-outline shadow-sm z-50 py-md">
        <div className="px-lg mb-xl mt-sm flex items-center gap-sm cursor-pointer" onClick={() => navigateToPage('dashboard')}>
          <img src="/logo.png" alt="TRADESPHERE Logo" className="w-8 h-8 rounded object-cover shadow-[0_0_10px_rgba(0,102,255,0.4)]" />
          <div>
            <h1 className="font-sans text-[20px] font-bold text-white tracking-tight leading-none">TRADESPHERE</h1>
            <p className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider mt-1">Trade Intelligence</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-sm space-y-xs">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateToPage(item.id)}
              className={`w-full flex items-center gap-md px-md py-sm rounded transition-all duration-200 ease-in-out group cursor-pointer border-l-2 ${
                currentPage === item.id || 
                (item.id === 'documents' && currentPage === 'doc-intelligence') ||
                (item.id === 'transactions' && currentPage === 'compliance')
                  ? 'bg-white/5 text-white border-primary font-medium'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface border-transparent'
              }`}
            >
              <span className={`group-hover:text-primary transition-colors ${
                currentPage === item.id || 
                (item.id === 'documents' && currentPage === 'doc-intelligence') ||
                (item.id === 'transactions' && currentPage === 'compliance')
                  ? 'text-primary' : 'text-on-surface-variant'
              }`}>{item.icon}</span>
              <span className="font-label-md text-label-md">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="px-sm mt-auto pt-md border-t border-outline">
          <div className="flex items-center gap-sm p-sm rounded bg-surface-container border border-outline">
            <div className="w-8 h-8 rounded-full border border-outline p-[1px]">
              <div className="w-full h-full rounded-full bg-surface flex items-center justify-center overflow-hidden">
                <img 
                  alt="User avatar"
                  className="w-full h-full object-cover" 
                  src={user?.profile_picture || "https://lh3.googleusercontent.com/aida-public/AB6AXuB_N8yC3znt5o-yb7pR5V8YMcqchGExzpf8fupzgyebqOpomwxnz08bCO92YKoVA3VpKE5QLM40PoYdsG4YsfCTVcgcTbtc7sFiiSLseJzEmI5mX6D7nInbDGxo-Sc2kHV0063uxCFL5RtmCneWvjvte5GUmoY2UFYhjz25rT6lMq05hAgtvbsKCKHuRGp2ZrhBtKPOm-gBwGrrqWTOPy2ByhXVTo3Yw7DjW5jYUbnpDd600t1SsP-AxyiY7l8R81pdA1npSiI_AlF5"}
                />
              </div>
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface font-semibold truncate max-w-[150px]">{user?.full_name || 'Alex Vane'}</p>
              <p className="font-mono text-[9px] text-on-surface-variant truncate max-w-[150px]">{user?.company_name || 'Compliance Director'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[280px] flex flex-col min-h-screen relative bg-background">
        {/* Top Navbar */}
        <header className="flex justify-between items-center px-lg fixed top-0 right-0 w-full md:w-[calc(100%-280px)] h-16 bg-background/80 backdrop-blur-xl border-b border-outline shadow-sm z-40">
          <div className="flex items-center md:hidden gap-sm">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-1 rounded text-on-surface hover:bg-white/5 cursor-pointer"
            >
              <Menu size={20} />
            </button>
            <img src="/logo.png" alt="TRADESPHERE Logo" className="w-6 h-6 rounded object-cover shadow-[0_0_10px_rgba(0,102,255,0.4)]" />
            <h1 className="font-sans text-[16px] font-bold text-white tracking-tight">TRADESPHERE</h1>
          </div>

          {/* Search Bar */}
          <div 
            onClick={() => navigateToPage('transactions')}
            className="hidden md:flex items-center bg-surface-container border border-outline rounded px-md py-xs w-96 hover:border-primary/50 transition-all cursor-pointer"
          >
            <Search size={16} className="text-on-surface-variant mr-sm" />
            <span className="text-body-sm font-body-sm text-on-surface-variant/60 w-full select-none">
              Search transactions, entity checks...
            </span>
          </div>

          {/* Top Bar Actions */}
          <div className="flex items-center gap-md relative">
            <button 
              onClick={() => {
                setNotificationOpen(!notificationOpen);
                setProfileDropdownOpen(false);
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-white/5 transition-all cursor-pointer relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            </button>
            
            {/* Notification Dropdown */}
            {notificationOpen && (
              <div className="absolute right-14 top-12 w-80 glass-card rounded p-md border border-outline z-50 shadow-xl animate-fadeIn">
                <div className="flex justify-between items-center border-b border-outline pb-sm mb-sm">
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold">Notifications</span>
                  <button 
                    onClick={() => setNotificationOpen(false)}
                    className="text-[10px] text-primary hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-sm">
                  <div className="p-xs rounded bg-error/10 border border-error/20 text-error flex gap-xs items-start">
                    <span className="text-sm font-semibold mt-0.5">•</span>
                    <p className="font-body-sm text-body-sm text-[12px]">Sanctions check failed on TX-90231 (Shenzhen AeroParts).</p>
                  </div>
                  <div className="p-xs rounded bg-surface border border-outline text-white flex gap-xs items-start">
                    <span className="text-sm font-semibold mt-0.5 text-primary">•</span>
                    <p className="font-body-sm text-body-sm text-[12px] text-on-surface-variant">Export license approval pending for Apex Equipment.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Profile Dropdown */}
            <div className="relative" ref={profileDropdownRef}>
              <button 
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setNotificationOpen(false);
                }}
                className="w-8 h-8 rounded-full border border-outline p-[1px] cursor-pointer hover:border-primary transition-colors"
              >
                <div className="w-full h-full rounded-full bg-surface flex items-center justify-center overflow-hidden">
                  <img 
                    alt="User headshot"
                    className="w-full h-full object-cover" 
                    src={user?.profile_picture || "https://lh3.googleusercontent.com/aida-public/AB6AXuB_N8yC3znt5o-yb7pR5V8YMcqchGExzpf8fupzgyebqOpomwxnz08bCO92YKoVA3VpKE5QLM40PoYdsG4YsfCTVcgcTbtc7sFiiSLseJzEmI5mX6D7nInbDGxo-Sc2kHV0063uxCFL5RtmCneWvjvte5GUmoY2UFYhjz25rT6lMq05hAgtvbsKCKHuRGp2ZrhBtKPOm-gBwGrrqWTOPy2ByhXVTo3Yw7DjW5jYUbnpDd600t1SsP-AxyiY7l8R81pdA1npSiI_AlF5"}
                  />
                </div>
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 top-12 w-56 glass-card rounded border border-outline z-50 shadow-xl animate-fadeIn overflow-hidden">
                  <div className="p-md border-b border-outline bg-surface-container">
                    <p className="font-label-md text-label-md text-on-surface font-semibold truncate">{user?.full_name || 'Alex Vane'}</p>
                    <p className="font-body-sm text-[12px] text-on-surface-variant truncate">{user?.email || 'alex.vane@tradesphere.com'}</p>
                  </div>
                  <div className="p-xs">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-sm px-sm py-sm text-body-sm text-error hover:bg-error/10 rounded transition-colors cursor-pointer"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="p-margin-mobile md:p-margin-desktop mt-16 flex-1 flex flex-col relative z-0">
          {renderPage()}
        </div>
      </main>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex md:hidden animate-fadeIn">
          <div className="w-64 bg-surface border-r border-outline h-full p-md flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-xl">
                <div className="flex items-center gap-xs">
                  <img src="/logo.png" alt="TRADESPHERE Logo" className="w-6 h-6 rounded object-cover shadow-[0_0_10px_rgba(0,102,255,0.4)]" />
                  <span className="font-sans text-[16px] font-bold text-white">TRADESPHERE</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-xs">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigateToPage(item.id)}
                    className={`w-full flex items-center gap-md px-md py-sm rounded transition-all text-left cursor-pointer border-l-2 ${
                      currentPage === item.id
                        ? 'bg-white/5 text-white border-primary font-medium'
                        : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface border-transparent'
                    }`}
                  >
                    {item.icon}
                    <span className="font-label-md text-label-md">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="border-t border-outline pt-md">
              <p className="font-label-sm text-label-sm text-on-surface truncate">{user?.full_name || 'Alex Vane'}</p>
              <p className="font-mono text-[9px] text-on-surface-variant truncate">{user?.company_name || 'Compliance Director'}</p>
              <button 
                onClick={handleLogout}
                className="mt-sm flex items-center gap-xs text-error text-[12px] cursor-pointer hover:underline"
              >
                <LogOut size={12} /> Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
