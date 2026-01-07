
import React from 'react';
import { MOCK_COMPANIES } from '../constants.tsx';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Leads Jatim', value: '12,450+', icon: 'fa-building', color: 'bg-blue-500' },
    { label: 'Update Baru Hari Ini', value: '42', icon: 'fa-clock', color: 'bg-emerald-500' },
    { label: 'Lead Terverifikasi', value: '98%', icon: 'fa-check-circle', color: 'bg-indigo-500' },
    { label: 'Pengguna Aktif', value: '1.2k', icon: 'fa-users', color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">Selamat Datang di JatimLead</h1>
        <p className="text-slate-500 mt-2">Dapatkan akses ke database B2B terlengkap di Jawa Timur untuk pertumbuhan bisnis Anda.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
            <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg`}>
              <i className={`fas ${stat.icon} text-xl`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-lg">Lead Terbaru di Jawa Timur</h3>
            <button className="text-sm text-indigo-600 font-semibold hover:underline">Lihat Semua</button>
          </div>
          <div className="divide-y divide-slate-100">
            {MOCK_COMPANIES.map((company) => (
              <div key={company.id} className="p-4 hover:bg-slate-50 transition flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
                    {company.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{company.name}</h4>
                    <p className="text-xs text-slate-500">{company.city} • {company.sector}</p>
                  </div>
                </div>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">Baru Saja</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Butuh Lead Khusus?</h3>
            <p className="text-indigo-100 opacity-90 mb-6 leading-relaxed">
              Tim kami dapat membantu Anda mengumpulkan data spesifik berdasarkan wilayah atau bidang usaha tertentu yang belum ada di database.
            </p>
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition w-full">
              Hubungi Sales
            </button>
          </div>
          <i className="fas fa-rocket absolute -right-4 -bottom-4 text-white/10 text-9xl transform -rotate-12"></i>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
