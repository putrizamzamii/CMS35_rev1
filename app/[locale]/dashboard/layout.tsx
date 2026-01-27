"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Import untuk deteksi halaman aktif
import { 
  LayoutDashboard, 
  Users, 
  Bell, 
  Search, 
  ChevronDown, 
  User, 
  Globe,
  CreditCard, // Icon Plan & Billing
  Layers,      // Icon Content Builder
  Presentation // Icon Personal Project
} from "lucide-react";

import { ProfileProvider, useProfile } from "../../context/ProfileContext";
import { LanguageProvider, useLanguage } from "../../context/LanguageContext";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user } = useProfile();
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname(); // Untuk mengecek URL saat ini
  
  // State Dropdown Global
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showLang, setShowLang] = useState(false);

  // Helper untuk menentukan apakah menu sedang aktif (berwarna biru)
  const isActive = (path: string) => pathname.includes(path);
  const isBillingActive = pathname.includes('/pricing') || pathname.includes('/billing');

  const toggleLang = () => {
    setShowLang(!showLang);
    setShowNotif(false);
    setShowProfileDropdown(false);
  };

  const toggleNotif = () => {
    setShowNotif(!showNotif);
    setShowLang(false);
    setShowProfileDropdown(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F4F7FE]">
      {/* SIDEBAR */}
      <aside className="w-72 bg-white flex flex-col sticky top-0 h-screen p-6 shadow-sm z-20">
        <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer">
          <img src="https://cmlabs-co.s3.ap-southeast-1.amazonaws.com/email/new-logo-default.png" width="35" height="35" alt="logo" />
          <span className="text-2xl font-bold text-[#546cf3]">CMS</span>
        </div>
        
        <nav className="flex-1 space-y-2 text-left overflow-y-auto">
          {/* DASHBOARD */}
          <Link href="/dashboard" className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isActive('/dashboard') ? 'bg-blue-50 text-[#4318ff] font-bold' : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'}`}>
            <LayoutDashboard size={22} className={isActive('/dashboard') ? 'text-[#4318ff]' : 'text-[#a3aed0]'} /> 
            <span>{t.dashboard}</span>
          </Link>

          {/* ORGANIZATIONAL */}
          <Link href="/organizational" className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isActive('/organizational') ? 'bg-blue-50 text-[#4318ff] font-bold' : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'}`}>
            <Users size={22} className={isActive('/organizational') ? 'text-[#4318ff]' : 'text-[#a3aed0]'} /> 
            <span>{t.org}</span>
          </Link>

          {/* PERSONAL PROJECT */}
          <Link href="/personal" className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isActive('/personal') ? 'bg-blue-50 text-[#4318ff] font-bold' : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'}`}>
            <Presentation size={22} className={isActive('/personal') ? 'text-[#4318ff]' : 'text-[#a3aed0]'} /> 
            <span>Personal Project</span>
          </Link>

          {/* PLAN AND BILLING (Tambahan dari kode teman) */}
          <Link href="/pricing" className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isBillingActive ? 'bg-blue-50 text-[#4318ff] font-bold' : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'}`}>
            <CreditCard size={22} className={isBillingActive ? 'text-[#4318ff]' : 'text-[#a3aed0]'} /> 
            <span>Plan and Billing</span>
          </Link>

          {/* CONTENT BUILDER (Tambahan dari kode teman) */}
          <Link href="/content-builder" className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${isActive('/content-builder') ? 'bg-blue-50 text-[#4318ff] font-bold' : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'}`}>
            <Layers size={22} className={isActive('/content-builder') ? 'text-[#4318ff]' : 'text-[#a3aed0]'} /> 
            <span>Content Builder</span>
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* GLOBAL HEADER */}
        <header className="bg-white w-full h-[70px] px-8 flex items-center justify-between border-b border-gray-100 sticky top-0 z-30">
          <div className="relative flex items-center bg-[#F4F7FE] rounded-full px-4 py-2 w-64">
            <Search size={18} className="text-[#A3AED0]" />
            <input type="text" placeholder={t.search} className="bg-transparent border-none outline-none text-sm ml-2 w-full" />
          </div>

          <div className="flex items-center gap-6">
            {/* BAHASA */}
            <div className="relative">
              <div className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-all" onClick={toggleLang}>
                <Globe size={18} className="text-[#A3AED0]" />
                <span className="text-sm font-bold text-[#2B3674]">{t.langName}</span>
                <ChevronDown size={14} className="text-[#A3AED0]" />
              </div>
              {showLang && (
                <div className="absolute right-0 top-12 w-44 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-[60] animate-in fade-in zoom-in duration-200">
                  <div onClick={() => { setLang("en"); setShowLang(false); }} className="p-3 hover:bg-[#F4F7FE] rounded-xl text-xs font-bold text-[#2B3674] cursor-pointer">🇺🇸 English</div>
                  <div onClick={() => { setLang("id"); setShowLang(false); }} className="p-3 hover:bg-[#F4F7FE] rounded-xl text-xs font-bold text-[#2B3674] cursor-pointer">🇮🇩 Indonesia</div>
                </div>
              )}
            </div>

            {/* NOTIFIKASI */}
            <div className="relative">
              <div className="p-2 hover:bg-gray-50 rounded-full cursor-pointer transition-all relative" onClick={toggleNotif}>
                <Bell size={20} className="text-[#A3AED0]" />
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </div>
              {showNotif && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-[60] animate-in fade-in zoom-in duration-200 text-left">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-sm font-bold text-[#2B3674]">{t.notifications}</p>
                    <span className="text-[10px] text-[#4318ff] cursor-pointer hover:underline font-bold uppercase">Mark all read</span>
                  </div>
                  <div className="p-4 text-center bg-[#F4F7FE] rounded-2xl text-[11px] text-[#A3AED0]">{t.noNotif || "No new notifications."}</div>
                </div>
              )}
            </div>

            {/* PROFIL */}
            <div className="relative border-l pl-6">
              <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                <img src={user.photo} className="w-10 h-10 rounded-full object-cover ring-2 ring-transparent group-hover:ring-[#4318ff]/20 transition-all" alt="pfp" />
                <div className="hidden md:flex flex-col text-left">
                  <span className="text-sm font-bold text-[#2B3674]">{user.firstName}</span>
                  <span className="text-[10px] text-[#A3AED0] font-bold">Admin</span>
                </div>
                <ChevronDown size={14} className="text-[#A3AED0]" />
              </div>
              {showProfileDropdown && (
                <div className="absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-[60] animate-in fade-in zoom-in duration-200">
                  <Link href="/profile" onClick={() => setShowProfileDropdown(false)} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#2B3674] hover:bg-[#F4F7FE] rounded-xl transition-all">
                    <User size={18} className="text-[#4318ff]" /> <span>{t.profile}</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* AREA ISI HALAMAN */}
        <div className="flex-1 overflow-y-auto bg-[#F4F7FE]">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ProfileProvider>
        <DashboardContent>{children}</DashboardContent>
      </ProfileProvider>
    </LanguageProvider>
  );
}