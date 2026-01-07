
import React, { useState, useEffect } from 'react';
import { Company, Sector } from '../types';
import { SECTORS, EAST_JAVA_CITIES, MOCK_COMPANIES } from '../constants.tsx';
import { supabase } from '../services/supabaseClient';

interface LeadTableProps {
  userPlan: string;
}

const LeadTable: React.FC<LeadTableProps> = ({ userPlan }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<Sector | 'All'>('All');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [unlockedIds, setUnlockedIds] = useState<Set<string>>(new Set());
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies();
  }, [selectedSector, selectedCity]);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('companies')
        .select('*');

      if (selectedSector !== 'All') {
        query = query.eq('sector', selectedSector);
      }
      
      if (selectedCity !== 'All') {
        query = query.eq('city', selectedCity);
      }

      const { data, error } = await query;

      if (error) throw error;

      if (data && data.length > 0) {
        // Map database fields to our frontend type if necessary
        const mappedData = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          fullAddress: item.full_address,
          city: item.city,
          phone: item.phone,
          email: item.email,
          sector: item.sector,
          picName: item.pic_name,
          picPhone: item.pic_phone,
          isUnlocked: false
        }));
        setCompanies(mappedData);
      } else {
        // Jika DB kosong, gunakan mock data sebagai fallback demo
        setCompanies(MOCK_COMPANIES);
      }
    } catch (err) {
      console.error("Error fetching from Supabase:", err);
      setCompanies(MOCK_COMPANIES); // Fallback to mock
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = companies.filter(c => {
    const term = searchTerm.toLowerCase();
    return c.name.toLowerCase().includes(term) || 
           c.fullAddress.toLowerCase().includes(term);
  });

  const handleUnlock = (id: string) => {
    if (userPlan === 'Free' && unlockedIds.size >= 5) {
      alert("Batas akses lead harian untuk akun Free telah tercapai. Silakan upgrade ke Pro.");
      return;
    }
    setUnlockedIds(new Set([...unlockedIds, id]));
  };

  const isUnlocked = (id: string) => userPlan !== 'Free' || unlockedIds.has(id);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedSector('All');
    setSelectedCity('All');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Cari Nama Perusahaan atau Alamat..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="w-full lg:w-48">
            <div className="relative">
              <i className="fas fa-briefcase absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <select 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value as any)}
              >
                <option value="All">Semua Bidang</option>
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none"></i>
            </div>
          </div>

          <div className="w-full lg:w-48">
            <div className="relative">
              <i className="fas fa-map-marker-alt absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <select 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="All">Semua Kota</option>
                {EAST_JAVA_CITIES.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none"></i>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            {loading ? (
              <span className="flex items-center gap-2 italic">
                <i className="fas fa-circle-notch animate-spin text-indigo-500"></i> Sinkronisasi data...
              </span>
            ) : (
              <>
                <span className="font-semibold text-indigo-600">{filteredCompanies.length}</span> Perusahaan ditemukan
                {(searchTerm || selectedSector !== 'All' || selectedCity !== 'All') && (
                  <button onClick={resetFilters} className="ml-2 text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
                    <i className="fas fa-times-circle"></i> Hapus Filter
                  </button>
                )}
              </>
            )}
          </div>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-indigo-700 transition text-sm flex items-center gap-2">
            <i className="fas fa-sync-alt"></i> Refresh Data
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Perusahaan</th>
                <th className="px-6 py-4">Bidang</th>
                <th className="px-6 py-4">Lokasi</th>
                <th className="px-6 py-4">Kontak</th>
                <th className="px-6 py-4">PIC</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCompanies.map((company) => {
                const unlocked = isUnlocked(company.id);
                return (
                  <tr key={company.id} className="hover:bg-indigo-50/30 transition group">
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition">{company.name}</div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md">
                        {company.sector}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-bold text-slate-700">{company.city}</div>
                      <div className="text-xs text-slate-500 line-clamp-1">{company.fullAddress}</div>
                    </td>
                    <td className="px-6 py-5 text-sm">
                      <div className={unlocked ? 'text-slate-900 font-medium' : 'text-slate-300 font-mono italic text-xs'}>
                        {unlocked ? company.phone : '031-XXXXXX'}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm">
                      <div className={unlocked ? 'font-bold text-slate-900' : 'text-slate-300 font-mono italic'}>
                        {unlocked ? company.picName : '*** Nama ***'}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      {!unlocked ? (
                        <button 
                          onClick={() => handleUnlock(company.id)}
                          className="text-xs bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-indigo-700 transition shadow-sm flex items-center justify-center mx-auto gap-2"
                        >
                          <i className="fas fa-lock"></i> Buka
                        </button>
                      ) : (
                        <button className="text-emerald-600 hover:text-white p-2 rounded-lg hover:bg-emerald-600 border border-emerald-100 transition">
                          <i className="fab fa-whatsapp"></i>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredCompanies.length === 0 && !loading && (
          <div className="p-24 text-center">
            <i className="fas fa-database text-4xl text-slate-200 mb-4"></i>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Belum ada data di cloud</h3>
            <p className="text-slate-500">Silakan tambahkan data atau periksa koneksi Supabase Anda.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadTable;
