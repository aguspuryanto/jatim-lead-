
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: any;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'leads', icon: 'fa-database', label: 'Database Perusahaan' },
    { id: 'scraper', icon: 'fa-wand-magic-sparkles', label: 'AI Scraper' },
    { id: 'pricing', icon: 'fa-crown', label: 'Subscription' },
    { id: 'profile', icon: 'fa-user', label: 'Profil Saya' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen hidden md:flex flex-col">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
          <i className="fas fa-rocket text-xl"></i>
        </div>
        <span className="font-bold text-xl tracking-tight">JatimLead</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <p className="text-xs text-slate-400 uppercase font-semibold mb-2">Plan Sekarang</p>
          <div className="flex items-center justify-between">
            <span className="font-bold text-indigo-400">{user?.plan || 'Free'}</span>
            <button 
              onClick={() => setActiveTab('pricing')}
              className="text-xs bg-indigo-600/20 text-indigo-400 px-2 py-1 rounded hover:bg-indigo-600/30 transition"
            >
              Upgrade
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
