"use client";
import { useState } from "react";
import { ProfileProvider, useProfile } from "../../../context/ProfileContext";
import { LanguageProvider, useLanguage } from "../../../context/LanguageContext"; // Pastikan import ini ada
import Link from "next/link";
import { Bell, Globe, ArrowLeft, ChevronDown, Check } from "lucide-react";

function ProfileHeader() {
  const { user } = useProfile();
  const { lang, setLang, t } = useLanguage(); // Gunakan context bahasa

  // State untuk mengontrol dropdown
  const [showLang, setShowLang] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header className="bg-white w-full h-[75px] px-12 flex items-center justify-between border-b border-gray-100 sticky top-0 z-50 text-left">
      <div className="flex items-center gap-6">
        <Link href="/dashboard" className="flex items-center gap-2 text-[#A3AED0] hover:text-[#4318ff] group font-bold transition-colors">
          <ArrowLeft size={20} />
          <span className="text-sm">Back to Dashboard</span>
        </Link>
      </div>

      <div className="flex items-center gap-6">
        {/* --- DROPDOWN BAHASA --- */}
        <div className="relative">
          <button 
            onClick={() => { setShowLang(!showLang); setShowNotif(false); }}
            className="p-2 hover:bg-gray-50 rounded-xl transition-all flex items-center gap-2 text-[#A3AED0] hover:text-[#2B3674]"
          >
            <Globe size={18} />
            <span className="text-xs font-bold uppercase">{lang}</span>
          </button>

          {showLang && (
            <div className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-2xl border border-gray-50 p-2 animate-in fade-in zoom-in duration-200 z-[60]">
              <p className="px-3 py-2 text-[10px] font-bold text-[#A3AED0] uppercase tracking-widest">Select Language</p>
              <button 
                onClick={() => { setLang("en"); setShowLang(false); }}
                className="w-full flex items-center justify-between p-3 hover:bg-[#F4F7FE] rounded-xl text-sm font-bold text-[#2B3674] transition-all"
              >
                <span className="flex items-center gap-2">🇺🇸 English</span>
                {lang === "en" && <Check size={16} className="text-[#4318ff]" />}
              </button>
              <button 
                onClick={() => { setLang("id"); setShowLang(false); }}
                className="w-full flex items-center justify-between p-3 hover:bg-[#F4F7FE] rounded-xl text-sm font-bold text-[#2B3674] transition-all"
              >
                <span className="flex items-center gap-2">🇮🇩 Indonesia</span>
                {lang === "id" && <Check size={16} className="text-[#4318ff]" />}
              </button>
            </div>
          )}
        </div>

        {/* --- DROPDOWN NOTIFIKASI --- */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotif(!showNotif); setShowLang(false); }}
            className="p-2 hover:bg-gray-50 rounded-xl transition-all text-[#A3AED0] hover:text-[#2B3674] relative"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-50 p-6 animate-in fade-in zoom-in duration-200 z-[60]">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-[#2B3674]">Notifications</h4>
                <button className="text-[10px] font-bold text-[#4318ff] hover:underline">Mark all as read</button>
              </div>
              <div className="py-8 text-center bg-[#F4F7FE] rounded-2xl border border-dashed border-[#E9EDF7]">
                <p className="text-xs text-[#A3AED0] font-medium px-4">
                    {t.noNotif} {/* Ini akan mengambil "No new updates" atau "Tidak ada pembaruan" sesuai pilihan */}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* PROFILE INFO */}
        <div className="relative border-l pl-6 flex items-center gap-3">
          <img src={user.photo} className="w-9 h-9 rounded-full object-cover ring-2 ring-gray-50" alt="pfp" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#2B3674]">{user.firstName} {user.lastName}</span>
            <span className="text-[10px] text-[#A3AED0] font-bold uppercase tracking-wider">Admin Account</span>
          </div>
          <ChevronDown size={14} className="text-[#A3AED0] ml-1" />
        </div>
      </div>
    </header>
  );
}

// Komponen Pembungkus Utama
export default function RootProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ProfileProvider>
        <div className="min-h-screen bg-[#F4F7FE] flex flex-col">
          <ProfileHeader />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </ProfileProvider>
    </LanguageProvider>
  );
}