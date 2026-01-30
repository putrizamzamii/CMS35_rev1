"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  GitFork, 
  Bell, 
  Search, 
  ChevronDown, 
  User, 
  CreditCard, 
  Layers,       
  Presentation,
  FileText, 
  Settings,
  LogOut,
  Menu 
} from "lucide-react";

import { ProfileProvider, useProfile } from "../context/ProfileContext";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user } = useProfile();
  const { lang, setLang, t } = useLanguage(); // Kita butuh variabel 'lang' ini
  const pathname = usePathname();
  
  // --- STATE ---
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); 

  // --- HELPER ---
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

  const getSidebarItemClass = (active: boolean) => 
    `w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all ${
      active 
      ? 'bg-blue-50 text-[#4318ff] font-bold' 
      : 'text-[#a3aed0] font-medium hover:bg-gray-50 hover:text-[#2b3674]'
    }`;

  const getIconClass = (active: boolean) => 
    active ? 'text-[#4318ff]' : 'text-[#a3aed0]';

  return (
    <div className="flex min-h-screen bg-[#F4F7FE]">
      
      {/* ================= SIDEBAR ================= */}
      <aside 
        className={`bg-white flex-col sticky top-0 h-screen z-20 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'w-72 p-6 translate-x-0 border-r border-gray-200' : 'w-0 p-0 -translate-x-full overflow-hidden'
        } hidden md:flex`}
      >
        <div className="flex items-center gap-3 mb-8 px-2 h-10">
           <img 
             src="/logo.png" 
             alt="CMS Logo" 
             className="h-8 w-auto object-contain"
             onError={(e) => {
               e.currentTarget.style.display = 'none';
               const span = document.createElement('span');
               span.innerText = 'CMS';
               span.className = 'text-2xl font-bold text-[#4318ff]';
               e.currentTarget.parentNode?.appendChild(span);
             }} 
           />
           <span className="text-2xl font-bold text-[#2B3674]">CMS</span>
        </div>
        
        {/* === PERBAIKAN UTAMA DI SINI (Menambahkan ${lang}) === */}
        <nav className="flex-1 space-y-2 text-left overflow-y-auto custom-scrollbar">
          
          <Link href={`/${lang}/dashboard`} className={getSidebarItemClass(isActive('/dashboard'))}>
            <LayoutDashboard size={20} className={getIconClass(isActive('/dashboard'))} /> 
            <span>{t.dashboard || "Dashboard"}</span>
          </Link>

          <Link href={`/${lang}/organizational`} className={getSidebarItemClass(isActive('/organizational'))}>
            <GitFork size={20} className={`rotate-90 ${getIconClass(isActive('/organizational'))}`} /> 
            <span>{t.org || "Organizational"}</span>
          </Link>

          <Link href={`/${lang}/personal`} className={getSidebarItemClass(isActive('/personal'))}>
            <Presentation size={20} className={getIconClass(isActive('/personal'))} /> 
            <span>Personal Project</span>
          </Link>

          <Link href={`/${lang}/pricing`} className={getSidebarItemClass(isBillingActive)}>
            <CreditCard size={20} className={getIconClass(isBillingActive)} /> 
            <span>Plan and Billing</span>
          </Link>

          <Link href={`/${lang}/content-builder`} className={getSidebarItemClass(isActive('/content-builder'))}>
            <Layers size={20} className={getIconClass(isActive('/content-builder'))} /> 
            <span>Content Builder</span>
          </Link>

          <Link href={`/${lang}/content-management`} className={getSidebarItemClass(isActive('/content-management'))}>
            <FileText size={20} className={getIconClass(isActive('/content-management'))} /> 
            <span>Content Management</span>
          </Link>
        </nav>
        {/* ==================================================== */}

        <div className="mt-auto border-t border-gray-100 pt-4 space-y-1">
            <Link href={`/${lang}/settings`} className={getSidebarItemClass(isActive('/settings'))}>
                <Settings size={20} className={getIconClass(isActive('/settings'))} />
                <span>Settings</span>
            </Link>
            <button className="w-full flex items-center gap-4 py-3 px-4 rounded-xl text-[#a3aed0] font-medium hover:bg-red-50 hover:text-red-500 transition-all">
                <LogOut size={20} />
                <span>Log Out</span>
            </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT & TOPBAR ================= */}
      <main className="flex-1 flex flex-col min-w-0 transition-all">
        
        {/* TOPBAR */}
        <header className="bg-white/80 backdrop-blur-md w-full h-[80px] px-6 md:px-8 flex items-center justify-between sticky top-0 z-30 border-b border-gray-200">
            
            <div className="flex items-center gap-4 w-full max-w-2xl">
                <button 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-all"
                >
                    <Menu size={24} />
                </button>

                <div className="relative flex items-center bg-[#F4F7FE] rounded-full px-5 py-2.5 w-full max-w-xs md:max-w-md transition-all focus-within:ring-2 focus-within:ring-blue-100">
                    <Search size={18} className="text-[#8F9BBA]" />
                    <input 
                        type="text" 
                        placeholder={t.search || "Search..."} 
                        className="bg-transparent border-none outline-none text-sm ml-3 w-full text-[#2B3674] placeholder:text-[#8F9BBA] font-medium" 
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">
            
              {/* NOTIFIKASI */}
              <div className="relative">
                <button 
                  className="p-2 text-[#A3AED0] hover:text-[#2B3674] transition-colors relative" 
                  onClick={toggleNotif}
                >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                
                {showNotif && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-[0px_20px_95px_0px_rgba(201,203,225,0.6)] p-4 z-[60] border border-gray-100 animate-in fade-in zoom-in duration-200">
                      <div className="flex justify-between items-center mb-4">
                          <p className="text-base font-bold text-[#2B3674]">Notifications</p>
                          <span className="text-xs text-[#4318ff] cursor-pointer hover:underline font-bold">Mark all read</span>
                      </div>
                      <div className="p-4 text-center bg-[#F4F7FE] rounded-xl text-xs text-[#A3AED0]">
                          No new notifications.
                      </div>
                  </div>
                )}
              </div>

              {/* BAHASA */}
              <div className="relative hidden md:block">
                <div 
                  className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg transition-all"
                  onClick={toggleLang}
                >
                    <img 
                        src={lang === 'id' ? "https://flagcdn.com/w40/id.png" : "https://flagcdn.com/w40/gb.png"} 
                        alt="flag" 
                        className="w-6 h-4 object-cover rounded-[2px]"
                    />
                    <span className="text-sm font-bold text-[#2B3674]">
                      {lang === 'id' ? 'Indonesia' : 'English'}
                    </span>
                    <ChevronDown size={14} className="text-[#A3AED0]" />
                </div>
                
                {showLang && (
                  <div className="absolute right-0 top-12 w-40 bg-white rounded-xl shadow-[0px_20px_95px_0px_rgba(201,203,225,0.6)] py-2 z-[60] animate-in fade-in zoom-in duration-200 border border-gray-100">
                      <div onClick={() => { setLang("en"); setShowLang(false); }} className="flex items-center gap-3 px-4 py-2 hover:bg-[#F4F7FE] cursor-pointer text-sm font-bold text-[#2B3674]">
                          <img src="https://flagcdn.com/w40/gb.png" className="w-5 h-auto rounded-[2px]" alt="UK" /> 
                          English
                      </div>
                      <div onClick={() => { setLang("id"); setShowLang(false); }} className="flex items-center gap-3 px-4 py-2 hover:bg-[#F4F7FE] cursor-pointer text-sm font-bold text-[#2B3674]">
                          <img src="https://flagcdn.com/w40/id.png" className="w-5 h-auto rounded-[2px]" alt="ID" /> 
                          Indonesia
                      </div>
                  </div>
                )}
              </div>

              {/* PROFIL */}
              <div className="relative border-l pl-4 border-gray-200">
                <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                  <img 
                      src={user?.photo || "https://i.pravatar.cc/150?u=user"} 
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm" 
                      alt="pfp" 
                  />
                  <div className="hidden lg:flex flex-col text-left">
                      <span className="text-sm font-bold text-[#2B3674]">{user?.firstName || "User"}</span>
                      <span className="text-[11px] text-[#A3AED0] font-medium">Admin</span>
                  </div>
                  <ChevronDown size={14} className="text-[#A3AED0] group-hover:text-[#2B3674] transition-colors" />
                </div>
                
                {showProfileDropdown && (
                  <div className="absolute right-0 top-14 w-48 bg-white rounded-xl shadow-[0px_20px_95px_0px_rgba(201,203,225,0.6)] p-2 z-[60] animate-in fade-in zoom-in duration-200 border border-gray-100">
                      <Link href={`/${lang}/profile`} onClick={() => setShowProfileDropdown(false)} className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-[#2B3674] hover:bg-[#F4F7FE] rounded-lg transition-all">
                          <User size={16} className="text-[#4318ff]" /> <span>Profile</span>
                      </Link>
                      <button className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-all mt-1">
                          <LogOut size={16} /> <span>Log Out</span>
                      </button>
                  </div>
                )}
              </div>

            </div>
        </header>

        {/* AREA ISI HALAMAN */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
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