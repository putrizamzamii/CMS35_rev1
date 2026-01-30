"use client";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export const translations = {
  en: {
    // DASHBOARD
    dashboard: "Dashboard",
    org: "Organizational",
    logout: "Log Out",
    profile: "My Profile",
    search: "Search",
    langName: "English",
    notifications: "Notifications",
    noNotif: "No new updates today.",
    totalPersonal: "Total Personal Project",
    totalOrg: "Total Organization Project",
    totalCollab: "Total Collaborator",
    fromYesterday: "Up from yesterday",
    fromPastWeek: "Up from past week",
    deadlines: "Deadlines",
    overdue: "Overdue",
    dueSoon: "Due Soon",
    upcoming: "Upcoming",
    trend: "Content Production Trend",
    recently: "Recently Activity",
    published: "Published",
    created: "Created",
    
    // PROFILE PAGE
    profileTitle: "Public Profile",
    profileDesc: "Manage your identity across the platform.",
    firstName: "First Name",
    lastName: "Last Name",
    aboutMe: "About Me",
    saveBtn: "Save Profile Changes",
    successMsg: "Profile updated successfully.",
    accountSettings: "Account Settings",
    myProfile: "My Profile",
    pfpTitle: "Profile Picture",
    pfpDesc: "Upload a high-quality avatar to be seen by others.",
    purchases: "Purchases",
    security: "Security",
    devFeatures: "Developers Features",

    // ADDITIONAL CONTENT
    billingTitle: "Billing History",
    billingDesc: "View and manage your recent purchases.",
    securityTitle: "Account Security",
    securityDesc: "Manage your password and security settings.",
    devTitle: "Developer Tools",
    devDesc: "Access API keys and documentation.",
    underDev: "This section is currently under development."
  },
  id: {
    // DASHBOARD
    dashboard: "Beranda",
    org: "Organisasi",
    logout: "Keluar",
    profile: "Profil Saya",
    search: "Cari",
    langName: "Indonesia",
    notifications: "Notifikasi",
    noNotif: "Tidak ada pembaruan hari ini.",
    totalPersonal: "Total Proyek Pribadi",
    totalOrg: "Total Proyek Organisasi",
    totalCollab: "Total Kolaborator",
    fromYesterday: "Naik dari kemarin",
    fromPastWeek: "Naik dari minggu lalu",
    deadlines: "Tenggat Waktu",
    overdue: "Terlambat",
    dueSoon: "Segera",
    upcoming: "Mendatang",
    trend: "Tren Produksi Konten",
    recently: "Aktivitas Terbaru",
    published: "Diterbitkan",
    created: "Dibuat",

    // PROFILE PAGE
    profileTitle: "Profil Publik",
    profileDesc: "Kelola identitas Anda di seluruh platform.",
    firstName: "Nama Depan",
    lastName: "Nama Belakang",
    aboutMe: "Tentang Saya",
    saveBtn: "Simpan Perubahan Profil",
    successMsg: "Profil berhasil diperbarui.",
    accountSettings: "Pengaturan Akun",
    myProfile: "Profil Saya",
    pfpTitle: "Foto Profil",
    pfpDesc: "Unggah avatar berkualitas tinggi agar dapat dilihat oleh orang lain.",
    purchases: "Pembelian",
    security: "Keamanan",
    devFeatures: "Fitur Pengembang",

    // ADDITIONAL CONTENT
    billingTitle: "Riwayat Tagihan",
    billingDesc: "Lihat dan kelola pembelian terbaru Anda.",
    securityTitle: "Keamanan Akun",
    securityDesc: "Kelola kata sandi dan pengaturan keamanan Anda.",
    devTitle: "Alat Pengembang",
    devDesc: "Akses kunci API dan dokumentasi.",
    underDev: "Bagian ini sedang dalam pengembangan."
  }
};

interface LanguageContextType {
  lang: "en" | "id";
  setLang: (l: "en" | "id") => void;
  t: any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<"en" | "id">("en");

  useEffect(() => {
    const savedLang = localStorage.getItem("app_lang") as "en" | "id";
    if (savedLang) setLangState(savedLang);
  }, []);

  const setLang = (l: "en" | "id") => {
    setLangState(l);
    localStorage.setItem("app_lang", l);
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};