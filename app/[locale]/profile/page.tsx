"use client";
import { useState, useEffect, ChangeEvent } from "react";
import { useProfile } from "../../../context/ProfileContext";
import { useLanguage } from "../../../context/LanguageContext";
import { 
  User, Settings, ShoppingBag, ShieldCheck, Code, 
  Camera, CheckCircle2, Lock, Terminal, X, Copy, ExternalLink
} from "lucide-react";

export default function ProfilePage() {
  const { user, updateUser } = useProfile();
  const { t } = useLanguage(); 
  const [activeTab, setActiveTab] = useState("My Profile");
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    photo: user.photo,
  });

  useEffect(() => {
    setFormData({ firstName: user.firstName, lastName: user.lastName, photo: user.photo });
  }, [user]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result as string });
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSave = () => {
    updateUser(formData);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "My Profile":
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="text-2xl font-bold text-[#2B3674]">{t.profileTitle}</h3>
              <p className="text-sm text-[#A3AED0]">{t.profileDesc}</p>
            </div>
            
            <div className="flex items-center gap-8 bg-gradient-to-r from-[#F4F7FE] to-transparent p-8 rounded-[32px] border border-white">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden">
                  <img src={formData.photo} className="w-full h-full object-cover" alt="pfp" />
                </div>
                <label className="absolute bottom-0 right-0 bg-[#4318ff] text-white p-2 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-all border-2 border-white">
                  <Camera size={16} />
                  <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
                </label>
              </div>
              <div>
                <h4 className="font-bold text-[#2B3674] mb-1">{t.pfpTitle}</h4>
                <p className="text-xs text-[#A3AED0] leading-relaxed max-w-[200px]">{t.pfpDesc}</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-[10px] bg-green-100 text-green-600 px-2 py-1 rounded-md font-bold uppercase">Active</span>
                  <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-1 rounded-md font-bold uppercase">Admin</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#2B3674] uppercase tracking-widest ml-1">{t.firstName}</label>
                <input className="w-full border-2 border-gray-50 rounded-2xl p-4 text-sm outline-none focus:border-[#4318ff] bg-[#F4F7FE]/30 transition-all" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#2B3674] uppercase tracking-widest ml-1">{t.lastName}</label>
                <input className="w-full border-2 border-gray-50 rounded-2xl p-4 text-sm outline-none focus:border-[#4318ff] bg-[#F4F7FE]/30 transition-all" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
              </div>
              <div className="col-span-2 space-y-2">
                <label className="text-[11px] font-bold text-[#2B3674] uppercase tracking-widest ml-1">Email Address</label>
                <input className="w-full border-2 border-gray-50 rounded-2xl p-4 text-sm text-[#A3AED0] bg-gray-50/50 cursor-not-allowed" value="admin.alexa@cmlabs.co" disabled />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button onClick={handleSave} className="bg-[#4318ff] text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#3311cc] transition-all transform hover:-translate-y-1">{t.saveBtn}</button>
            </div>
          </div>
        );

      case "Account Settings":
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="text-xl font-bold text-[#2B3674]">{t.accountSettings}</h3>
              <p className="text-sm text-[#A3AED0]">Konfigurasi preferensi dasar akun Anda.</p>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { title: "Notifikasi Email", desc: "Terima update harian proyek melalui email", active: true },
                { title: "Laporan Mingguan", desc: "Ringkasan performa konten setiap senin", active: false },
                { title: "Mode Gelap", desc: "Tampilan antarmuka yang lebih nyaman di mata", active: false, label: "Beta" }
              ].map((item, i) => (
                <div key={i} className="py-6 flex items-center justify-between">
                  <div className="pr-4">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-[#2B3674]">{item.title}</h4>
                      {item.label && <span className="text-[9px] bg-[#4318ff]/10 text-[#4318ff] px-1.5 py-0.5 rounded font-bold uppercase">{item.label}</span>}
                    </div>
                    <p className="text-xs text-[#A3AED0] mt-0.5">{item.desc}</p>
                  </div>
                  <button className={`w-11 h-6 rounded-full transition-all relative ${item.active ? 'bg-[#4318ff]' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.active ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "Purchases":
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="text-xl font-bold text-[#2B3674]">{t.purchases}</h3>
              <p className="text-sm text-[#A3AED0]">Riwayat transaksi dan langganan Anda.</p>
            </div>
            <div className="overflow-hidden border border-gray-100 rounded-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F4F7FE] text-[#A3AED0] uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Paket</th>
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#2B3674]">Premium Plan</td>
                    <td className="px-6 py-4 text-[#A3AED0]">24 Jan 2024</td>
                    <td className="px-6 py-4 font-bold text-[#2B3674]">IDR 450.000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case "Security":
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="text-xl font-bold text-[#2B3674]">{t.security}</h3>
              <p className="text-sm text-[#A3AED0]">Lindungi akun Anda dengan fitur keamanan tambahan.</p>
            </div>
            <div className="space-y-4">
              <div className="p-5 border border-gray-100 rounded-2xl flex justify-between items-center bg-white hover:border-[#4318ff]/20 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-gray-50 text-[#2B3674] rounded-xl"><Lock size={18} /></div>
                  <div>
                    <p className="text-sm font-bold text-[#2B3674]">Kata Sandi</p>
                    <p className="text-[11px] text-[#A3AED0]">Terakhir diubah 3 bulan lalu</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-[#4318ff] bg-[#F4F7FE] px-4 py-2 rounded-xl">Update</button>
              </div>
            </div>
          </div>
        );

      case "Developers":
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-6">
              <h3 className="text-xl font-bold text-[#2B3674]">{t.devFeatures}</h3>
              <p className="text-sm text-[#A3AED0]">Kelola API Key untuk integrasi layanan.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-[#A3AED0] uppercase tracking-wider ml-1">Live API Key</label>
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 font-mono text-xs text-[#2B3674]">
                    cml_live_8829••••••••••••••••
                  </div>
                  <button className="p-3 border border-gray-200 rounded-xl text-[#2B3674] hover:bg-gray-50"><Copy size={16} /></button>
                </div>
              </div>
              <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex items-start gap-3">
                <Terminal size={18} className="text-[#4318ff] mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#2B3674]">Dokumentasi Pengembang</h4>
                  <p className="text-[11px] text-[#A3AED0] mt-1">Gunakan SDK kami untuk integrasi yang lebih cepat.</p>
                  <button className="text-[11px] font-bold text-[#4318ff] mt-2 flex items-center gap-1">Lihat Docs <ExternalLink size={12}/></button>
                </div>
              </div>
            </div>
          </div>
        );
      
      default: return null;
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto py-12 px-6 relative text-left">
      {showToast && (
        <div className="fixed bottom-10 right-10 flex items-center gap-4 bg-[#2B3674] text-white p-5 rounded-[24px] shadow-2xl z-[100] border border-white/10 animate-in slide-in-from-right-10">
          <CheckCircle2 size={20} className="text-green-400" />
          <div className="pr-8">
            <h4 className="font-bold text-sm">Success!</h4>
            <p className="text-[11px] text-[#A3AED0] font-medium">{t.successMsg}</p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-[#A3AED0] hover:text-white"><X size={16} /></button>
        </div>
      )}

      <div className="flex gap-12">
        <div className="w-72 shrink-0">
          <h2 className="text-[11px] font-bold text-[#A3AED0] uppercase tracking-[0.2em] mb-6 px-4">{t.accountSettings}</h2>
          <nav className="space-y-1">
            {[
              { id: "My Profile", label: t.myProfile, icon: User },
              { id: "Account Settings", label: t.accountSettings, icon: Settings },
              { id: "Purchases", label: t.purchases, icon: ShoppingBag },
              { id: "Security", label: t.security, icon: ShieldCheck },
              { id: "Developers", label: t.devFeatures, icon: Code }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all text-sm ${activeTab === tab.id ? 'bg-white shadow-sm text-[#4318ff]' : 'text-[#A3AED0] hover:bg-white/50 hover:text-[#2B3674]'}`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 min-h-[600px]">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}