import React, { useState } from 'react';
import { Settings as SettingsIcon, Shield, Key, Save, User } from 'lucide-react';

export const Settings: React.FC = () => {
  const [autoApprove, setAutoApprove] = useState(true);
  const [strictScans, setStrictScans] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);

  const storedUser = localStorage.getItem('sentians_user');
  let user = { full_name: 'Alex Vane', company_name: 'Apex Industrial Equipment', email: 'alex.vane@tradesphere.com' };
  if (storedUser) {
    try {
      user = JSON.parse(storedUser);
    } catch (e) {
      console.error('Failed to parse user session in Settings:', e);
    }
  }

  return (
    <div className="flex flex-col gap-lg animate-fadeIn">
      {/* Title */}
      <div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold flex items-center gap-xs">
          <SettingsIcon className="text-primary" /> Platform Settings
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Configure Sentinel AI thresholds, notification channels, and API credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Settings Form */}
        <div className="lg:col-span-2 glass-card rounded-xl p-lg flex flex-col gap-md">
          <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm">
            <Shield size={18} className="text-primary" /> Compliance Engine Rulesets
          </h3>
          
          <div className="space-y-md">
            <div className="flex items-center justify-between border-b border-white/5 pb-md">
              <div>
                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Auto-Approve Low Risk Items</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px] mt-0.5">
                  Automatically mark transactions as 'Cleared' if the compliance score exceeds 92%.
                </p>
              </div>
              <input 
                type="checkbox" 
                checked={autoApprove}
                onChange={() => setAutoApprove(!autoApprove)}
                className="w-10 h-6 bg-surface-container border border-white/10 rounded-full focus:ring-0 focus:outline-none accent-primary"
              />
            </div>

            <div className="flex items-center justify-between border-b border-white/5 pb-md">
              <div>
                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Strict Dual-Use Screening</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px] mt-0.5">
                  Force manual reviews for all items classified under EU or US dual-use Annexes, regardless of exporter score.
                </p>
              </div>
              <input 
                type="checkbox" 
                checked={strictScans}
                onChange={() => setStrictScans(!strictScans)}
                className="w-10 h-6 bg-surface-container border border-white/10 rounded-full focus:ring-0 focus:outline-none accent-primary"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-label-md text-label-md text-on-surface font-semibold">Automated Email Alerts</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant text-[13px] mt-0.5">
                  Send high-risk warning flags to compliance officers immediately.
                </p>
              </div>
              <input 
                type="checkbox" 
                checked={emailAlerts}
                onChange={() => setEmailAlerts(!emailAlerts)}
                className="w-10 h-6 bg-surface-container border border-white/10 rounded-full focus:ring-0 focus:outline-none accent-primary"
              />
            </div>
          </div>

          <button className="mt-md px-md py-sm rounded bg-primary text-on-primary hover:bg-primary-fixed-dim transition-colors font-label-sm text-label-sm font-semibold flex items-center gap-xs cursor-pointer bloom-primary w-fit">
            <Save size={14} /> Save Configuration
          </button>
        </div>

        {/* Right side widgets: User Profile & API Credentials */}
        <div className="flex flex-col gap-lg">
          {/* User Profile Card */}
          <div className="glass-card rounded-xl p-lg flex flex-col gap-md">
            <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm">
              <User size={18} className="text-primary" /> User Profile
            </h3>
            
            <div className="space-y-sm">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase text-[10px]">Full Name</span>
                <p className="font-body-md text-body-md text-on-surface font-semibold mt-0.5">{user.full_name}</p>
              </div>

              <div className="border-t border-white/5 pt-sm">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase text-[10px]">Company Name</span>
                <p className="font-body-md text-body-md text-on-surface font-semibold mt-0.5">{user.company_name}</p>
              </div>

              <div className="border-t border-white/5 pt-sm">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase text-[10px]">Email Address</span>
                <p className="font-body-md text-body-md text-on-surface font-semibold mt-0.5">{user.email}</p>
              </div>
            </div>
          </div>

          {/* API Credentials */}
          <div className="glass-card rounded-xl p-lg flex flex-col justify-between h-fit gap-md">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm mb-md">
                <Key size={18} className="text-primary" /> API Tokens
              </h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Sentinel Scan Key</span>
              <div className="mt-sm p-sm rounded bg-surface-container border border-white/10 font-mono text-label-sm text-on-surface-variant truncate">
                sh_live_9a2f...10283c749921ef
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant text-[12px] mt-md">
                Use this secret key to automate document submissions from your ERP or custom TMS platforms.
              </p>
            </div>
            <button className="py-sm w-full bg-white/5 border border-white/10 rounded font-label-md text-label-md text-primary hover:bg-white/10 transition-all cursor-pointer">
              Generate New Token
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
