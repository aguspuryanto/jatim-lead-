
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LeadTable from './components/LeadTable';
import Pricing from './components/Pricing';
import Scraper from './components/Scraper';
import { User } from './types';
import { supabase } from './services/supabaseClient';

const App: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Flag untuk mode development
  const isDevMode = true;

  useEffect(() => {
    // Check active session dari Supabase
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setSession(session);
        mapSupabaseUser(session.user);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setSession(session);
        mapSupabaseUser(session.user);
      } else if (!isDevMode) {
        // Hanya hapus session jika bukan di dev mode atau memang logout
        setSession(null);
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const mapSupabaseUser = (sbUser: any) => {
    setUser({
      id: sbUser.id || 'dev-id',
      name: sbUser.user_metadata?.full_name || sbUser.email?.split('@')[0] || 'User',
      email: sbUser.email || '',
      plan: 'Free'
    });
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (authMode === 'login') {
        if (isDevMode) {
          // BYPASS LOGIN: Semua email diizinkan
          const mockUser = {
            id: 'dev-user-' + Math.random().toString(36).substr(2, 9),
            email: email,
            user_metadata: { full_name: email.split('@')[0] }
          };
          const mockSession = { user: mockUser, access_token: 'dev-token' };
          
          setSession(mockSession);
          mapSupabaseUser(mockUser);
          console.log("Dev Mode: Login bypassed for", email);
        } else {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) throw error;
        }
      } else {
        // Registrasi tetap menggunakan Supabase atau bisa di-bypass juga
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName }
          }
        });
        if (error) throw error;
        alert("Pendaftaran berhasil! Silakan periksa email untuk konfirmasi.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!isDevMode) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'leads': return <LeadTable userPlan={user?.plan || 'Free'} />;
      case 'scraper': return <Scraper />;
      case 'pricing': return <Pricing />;
      case 'profile': return (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 max-w-2xl animate-fadeIn">
          <h2 className="text-2xl font-bold mb-6">Profil Pengguna</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Terhubung sebagai</p>
                <p className="text-xl font-bold text-slate-900">{user?.name}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-100 rounded-xl">
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email</label>
                <p className="font-semibold text-slate-700">{user?.email}</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl">
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Paket Berlangganan</label>
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg font-bold text-xs">
                  {user?.plan} Plan
                </span>
              </div>
            </div>
            {isDevMode && (
               <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm">
                  <i className="fas fa-info-circle mr-2"></i>
                  Anda sedang dalam <strong>Mode Pengembangan</strong>. Auth Supabase dinonaktifkan untuk sementara.
               </div>
            )}
            <div className="pt-6">
              <button 
                onClick={handleLogout}
                className="w-full md:w-auto px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition flex items-center justify-center gap-2"
              >
                <i className="fas fa-sign-out-alt"></i> Keluar dari Akun
              </button>
            </div>
          </div>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  if (loading && !session) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-indigo-300 font-medium">Menghubungkan ke JatimLead Cloud...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden p-8 md:p-12 animate-fadeIn relative">
          {isDevMode && (
            <div className="absolute top-4 right-4">
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                Development Mode
              </span>
            </div>
          )}
          
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4">
              <i className="fas fa-rocket"></i>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">JatimLead</h1>
            <p className="text-slate-500 mt-2">B2B Lead Management Platform</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl flex items-center gap-3">
              <i className="fas fa-exclamation-circle text-lg"></i>
              <span>{error}</span>
            </div>
          )}

          <div className="mb-6 p-4 bg-indigo-50 rounded-xl text-xs text-indigo-700 leading-relaxed border border-indigo-100">
            <i className="fas fa-lightbulb mr-2"></i>
            <strong>Demo:</strong> Masukkan email apa saja dan password sembarang untuk masuk.
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {authMode === 'register' && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
                <input 
                  type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition" 
                  placeholder="Contoh: Budi Santoso"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Bisnis</label>
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition" 
                placeholder="nama@perusahaan.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
              <input 
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition" 
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transform transition hover:-translate-y-1 disabled:opacity-50 disabled:transform-none"
            >
              {loading ? <i className="fas fa-spinner animate-spin"></i> : (authMode === 'login' ? 'Masuk Sekarang (Bypass)' : 'Daftar Akun')}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setError(null); }}
              className="text-slate-600 hover:text-indigo-600 font-medium transition"
            >
              {authMode === 'login' ? 'Belum punya akun? Daftar gratis' : 'Sudah punya akun? Masuk'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />
      
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4 text-slate-500">
            <span className="capitalize font-medium text-slate-800">{activeTab.replace('-', ' ')}</span>
            <div className="h-4 w-px bg-slate-200 mx-1"></div>
            <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
              {isDevMode ? 'Dev Mode (Bypass Auth)' : 'Supabase Connected'}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-slate-400 hover:text-slate-600">
              <i className="fas fa-bell text-xl"></i>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">2</span>
            </button>
            <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 leading-none">{user?.name}</p>
                <p className="text-[10px] font-bold text-indigo-600 uppercase mt-1">{user?.plan} Plan</p>
              </div>
              <button onClick={() => setActiveTab('profile')} className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold hover:ring-2 hover:ring-indigo-500 transition">
                {user?.name?.charAt(0).toUpperCase()}
              </button>
            </div>
          </div>
        </header>

        <div className="p-8">
          {renderContent()}
        </div>

        <footer className="p-8 text-center text-slate-400 text-sm flex items-center justify-center gap-4">
          <span>&copy; 2025 JatimLead Platform</span>
          <span className="text-slate-200">|</span>
          <div className="flex items-center gap-1.5">
            <i className="fas fa-shield-alt"></i>
            {isDevMode ? 'Local Dev Mode' : 'Data Terenkripsi Supabase'}
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
