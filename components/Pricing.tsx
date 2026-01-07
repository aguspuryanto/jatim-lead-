
import React, { useState } from 'react';
import { PRICING_PLANS } from '../constants.tsx';

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="py-8 animate-fadeIn">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Pilih Paket Berlangganan</h2>
        <p className="text-slate-500 max-w-2xl mx-auto mb-8">
          Akses database B2B terlengkap di Jawa Timur dan mulai ekspansi bisnis Anda hari ini. Hemat hingga 20% dengan paket tahunan.
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-semibold ${!isYearly ? 'text-indigo-600' : 'text-slate-500'}`}>Bulanan</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-8 bg-slate-200 rounded-full relative p-1 transition-colors hover:bg-slate-300"
          >
            <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform transform ${isYearly ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </button>
          <span className={`text-sm font-semibold ${isYearly ? 'text-indigo-600' : 'text-slate-500'}`}>Tahunan (Hemat 20%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {PRICING_PLANS.map((plan) => (
          <div 
            key={plan.id} 
            className={`bg-white rounded-3xl p-8 border ${plan.recommended ? 'border-indigo-600 ring-4 ring-indigo-50 shadow-2xl relative' : 'border-slate-200 shadow-lg'} transition-transform hover:scale-105`}
          >
            {plan.recommended && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                Terpopuler
              </span>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold">Rp</span>
                <span className="text-5xl font-extrabold">
                  {(isYearly ? plan.priceYearly / 12 : plan.priceMonthly).toLocaleString('id-ID')}
                </span>
                <span className="text-slate-400 font-medium">/bln</span>
              </div>
              {isYearly && plan.id !== 'free' && (
                <p className="text-xs text-emerald-600 font-bold mt-2">Ditagih Rp {plan.priceYearly.toLocaleString('id-ID')} / tahun</p>
              )}
            </div>

            <ul className="space-y-4 mb-10">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                  <i className="fas fa-check-circle text-indigo-500 mt-1"></i>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-xl font-bold transition ${
              plan.recommended 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg' 
                : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
            }`}>
              {plan.id === 'free' ? 'Sedang Digunakan' : 'Berlangganan Sekarang'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
