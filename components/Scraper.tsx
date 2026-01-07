
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { supabase } from '../services/supabaseClient';
import { Company } from '../types';

const Scraper: React.FC = () => {
  const [url, setUrl] = useState('https://kemenperin.go.id/direktori-perusahaan');
  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Partial<Company>[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAIScrape = async () => {
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      // Prompt khusus untuk mengekstrak data dari teks/HTML Kemenperin
      const prompt = htmlContent.trim() 
        ? `Ekstrak data perusahaan dari konten berikut ini. Fokus cari Nama Perusahaan, Alamat Lengkap, Kota, dan terutama EMAIL PERUSAHAAN. Konten: ${htmlContent.substring(0, 10000)}`
        : `Gunakan alat pencarian untuk mencari daftar perusahaan terbaru di Jawa Timur dari direktori Kemenperin (${url}) dan berikan minimal 5 data perusahaan beserta emailnya.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                fullAddress: { type: Type.STRING },
                city: { type: Type.STRING },
                phone: { type: Type.STRING },
                email: { type: Type.STRING },
                sector: { type: Type.STRING },
                picName: { type: Type.STRING },
                picPhone: { type: Type.STRING },
              },
              required: ["name", "email", "fullAddress"]
            }
          }
        }
      });

      if (response.text) {
        const data = JSON.parse(response.text.trim());
        setResults(data);
      }
    } catch (err: any) {
      console.error(err);
      setError("Gagal mengekstrak data. Pastikan API Key valid dan konten yang ditempel benar.");
    } finally {
      setLoading(false);
    }
  };

  const saveToDatabase = async (company: Partial<Company>) => {
    try {
      const { error } = await supabase.from('companies').insert({
        name: company.name,
        full_address: company.fullAddress,
        city: company.city || 'Jawa Timur',
        phone: company.phone || '-',
        email: company.email,
        sector: company.sector || 'Lainnya',
        pic_name: company.picName || '-',
        pic_phone: company.picPhone || '-'
      });

      if (error) throw error;
      alert(`Berhasil menyimpan ${company.name} ke database!`);
    } catch (err: any) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <i className="fas fa-wand-magic-sparkles text-indigo-600"></i>
          AI Scraper Assistant
        </h1>
        <p className="text-slate-500 mt-2">Ekstrak data direktori Kemenperin atau sumber B2B lainnya langsung ke database Anda.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Input Sumber Data</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">URL Target (Opsional)</label>
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition text-sm"
                  placeholder="https://kemenperin.go.id/direktori-perusahaan..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tempel Konten/HTML (Sangat Direkomendasikan)</label>
                <textarea 
                  rows={8}
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition text-sm font-mono"
                  placeholder="Buka situs Kemenperin, tekan Ctrl+A, lalu paste di sini..."
                ></textarea>
                <p className="text-xs text-slate-400 mt-2 italic">
                  * Karena kebijakan CORS, menempelkan konten langsung dari halaman web memberikan hasil ekstraksi email 90% lebih akurat.
                </p>
              </div>

              <button 
                onClick={handleAIScrape}
                disabled={loading}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? <i className="fas fa-circle-notch animate-spin"></i> : <i className="fas fa-bolt"></i>}
                Mulai Ekstraksi dengan AI
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm min-h-[400px]">
            <h3 className="font-bold text-lg mb-4">Hasil Ekstraksi</h3>
            
            {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm mb-4">{error}</div>}

            <div className="space-y-4">
              {results.length > 0 ? results.map((item, idx) => (
                <div key={idx} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition group">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">{item.name}</h4>
                      <p className="text-xs text-slate-500 mb-2">{item.fullAddress}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                          <i className="fas fa-envelope"></i> {item.email}
                        </span>
                        {item.phone && (
                          <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                            <i className="fas fa-phone"></i> {item.phone}
                          </span>
                        )}
                      </div>
                    </div>
                    <button 
                      onClick={() => saveToDatabase(item)}
                      className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-lg font-bold opacity-0 group-hover:opacity-100 transition shadow-sm"
                    >
                      Import
                    </button>
                  </div>
                </div>
              )) : !loading && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-300">
                  <i className="fas fa-magic text-5xl mb-4"></i>
                  <p className="font-medium">Belum ada data yang diekstrak</p>
                </div>
              )}

              {loading && (
                <div className="space-y-4 animate-pulse">
                  {[1,2,3].map(i => (
                    <div key={i} className="h-20 bg-slate-50 rounded-xl"></div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scraper;
