import React, { useState } from 'react';
import { ArrowRight, Mail, Lock, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';

interface SignInProps {
  onNavigate: (page: string) => void;
  onLogin: (user: { full_name: string; company_name: string; email: string }) => void;
}

export const SignIn: React.FC<SignInProps> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const { data: user, error: queryError } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle();

      if (queryError) {
        throw new Error(queryError.message);
      }

      if (!user || user.password !== password) {
        setError('Invalid Email or Password.');
        setLoading(false);
        return;
      }

      const userProfile = {
        full_name: user.full_name,
        company_name: user.company_name,
        email: user.email
      };
      localStorage.setItem('sentians_user', JSON.stringify(userProfile));
      
      onLogin(userProfile);
      onNavigate('dashboard');
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      const userProfile = {
        full_name: user.displayName || 'Google User',
        company_name: 'Independent',
        email: user.email || '',
        profile_picture: user.photoURL || '',
        uid: user.uid
      };
      
      localStorage.setItem('sentians_user', JSON.stringify(userProfile));
      onLogin(userProfile);
      onNavigate('dashboard');
    } catch (err: any) {
      setError(err.message || 'An error occurred during Google sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-background animate-fadeIn">
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-xl md:px-32 relative z-10">
        <div className="absolute top-lg left-lg flex items-center gap-sm cursor-pointer" onClick={() => onNavigate('landing')}>
          <img src="/logo.png" alt="TRADESPHERE Logo" className="w-8 h-8 rounded object-cover shadow-[0_0_15px_rgba(0,102,255,0.4)] bloom-primary" />
          <h1 className="font-sans text-[20px] font-bold text-primary tracking-tight leading-none">TRADESPHERE</h1>
        </div>

        <div className="max-w-[450px] w-full mx-auto">
          <h2 className="font-display-md text-[32px] font-bold text-on-surface mb-xs tracking-tight">Welcome back</h2>
          <p className="font-body-md text-on-surface-variant mb-xl">Sign in to access your enterprise dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-lg">
            {error && (
              <div className="p-sm rounded bg-error/10 border border-error/20 text-error font-label-sm text-label-sm flex items-center gap-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-error"></span> {error}
              </div>
            )}
            
            <div className="space-y-xs">
              <label className="font-label-sm text-label-sm text-on-surface">Work Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none">
                  <Mail size={16} className="text-on-surface-variant" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container border border-white/10 rounded-lg py-sm pl-xl pr-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="alex.vane@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-xs">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm text-on-surface">Password</label>
                <a href="#" className="font-label-sm text-label-sm text-primary hover:underline">Forgot Password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-md flex items-center pointer-events-none">
                  <Lock size={16} className="text-on-surface-variant" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container border border-white/10 rounded-lg py-sm pl-xl pr-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-white/10 bg-surface-container text-primary focus:ring-primary/50" />
              <label htmlFor="remember" className="ml-sm font-body-sm text-body-sm text-on-surface-variant">Remember me for 30 days</label>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-md bg-primary text-on-primary rounded-lg font-label-lg text-label-lg hover:bg-primary-fixed-dim transition-all bloom-primary flex items-center justify-center gap-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing In...' : 'Sign In'} {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-xl relative text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative">
              <span className="px-sm bg-background text-label-sm text-on-surface-variant uppercase tracking-wider">OR</span>
            </div>
          </div>

          <div className="mt-lg">
            <button 
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-md rounded-lg bg-surface-container border border-white/10 text-on-surface font-label-lg hover:bg-white/5 transition-colors cursor-pointer flex justify-center items-center gap-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
              Continue with Google
            </button>
          </div>

          <p className="text-center mt-xl font-body-sm text-on-surface-variant">
            Don't have an account? <span onClick={() => onNavigate('signup')} className="text-primary hover:underline cursor-pointer font-semibold">Request access</span>
          </p>
        </div>
      </div>

      {/* Right side: Illustration */}
      <div className="hidden lg:flex w-1/2 bg-surface/40 border-l border-white/5 relative overflow-hidden items-center justify-center">
        <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-primary/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-tertiary/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none"></div>
        
        {/* Abstract 3D/Glass element simulation */}
        <div className="relative w-96 h-96 z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-tertiary/20 rounded-3xl border border-white/10 backdrop-blur-xl transform rotate-12 animate-pulse flex items-center justify-center shadow-2xl">
            <div className="w-48 h-48 bg-surface-container/50 rounded-full border border-white/5 flex items-center justify-center">
              <ShieldCheck size={64} className="text-primary/50" />
            </div>
          </div>
          <div className="absolute -inset-4 bg-gradient-to-tr from-secondary/10 to-primary/10 rounded-3xl border border-white/5 backdrop-blur-sm transform -rotate-6 -z-10"></div>
        </div>
      </div>
    </div>
  );
};
