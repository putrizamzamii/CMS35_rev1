"use client";

import { useState } from "react";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid 
} from "recharts";
import { MoreVertical, FolderKanban, Calendar, ChevronRight, Plus } from "lucide-react";

// --- IMPORT COMPONENT LAYOUT GABUNGAN TADI ---
// Pastikan path-nya sesuai dengan lokasi file komponen kamu
import DashboardLayout from "@/components/DashboardLayout"; 
import { useLanguage } from "../../../context/LanguageContext";

const barData = [
  { name: "Mon", published: 40, created: 35 },
  { name: "Tue", published: 45, created: 38 },
  { name: "Wed", published: 30, created: 42 },
  { name: "Thu", published: 35, created: 30 },
  { name: "Fri", published: 38, created: 35 },
  { name: "Sat", published: 25, created: 28 },
  { name: "Sun", published: 42, created: 38 },
];

export default function DashboardPage() {
  // Kita perlu memanggil hook useLanguage di sini juga jika ada teks di page yang butuh translate
  // Tapi karena DashboardLayout sudah punya LanguageProvider, kita aman memanggilnya di sini
  // Asalkan DashboardLayout MEMBUNGKUS page ini.
  
  // NOTE: Karena useLanguage butuh Provider yang ada di dalam DashboardLayout,
  // idealnya logika page dipisah. TAPI, untuk cara simple sesuai request:
  // Kita bungkus return-nya saja.
  
  // NAMUN, ada trik sedikit: 
  // Karena 'useLanguage' hanya bisa dipanggil DI DALAM komponen yang dibungkus Provider,
  // dan Provider-nya ada di dalam <DashboardLayout>, maka kode di bawah ini 
  // mungkin akan error jika 't' diambil SEBELUM return.
  
  // SOLUSI AMAN: Kita buat konten isinya sebagai komponen terpisah, 
  // atau kita biarkan DashboardLayout menangani Providernya, 
  // tapi teks statis di sini kita hardcode dulu atau handle errornya.
  
  return (
    <DashboardLayout>
      <DashboardContentInside />
    </DashboardLayout>
  );
}

// --- KOMPONEN KONTEN UTAMA (Agar bisa baca Context dari Layout) ---
function DashboardContentInside() {
  const { t } = useLanguage(); 
  const [showActivityMenu, setShowActivityMenu] = useState(false);

  const pieData = [
    { name: t?.overdue || "Overdue", value: 45, color: "#ee5d50" },
    { name: t?.dueSoon || "Due Soon", value: 45, color: "#ffb547" },
    { name: t?.upcoming || "Upcoming", value: 10, color: "#4318ff" },
  ];

  const handleCardClick = (label: string) => {
    alert(`Navigating to detail: ${label}`);
  };

  const handleAddNewOrg = () => {
    const orgName = prompt("Enter Organization Name:");
    if (orgName) alert(`Organization ${orgName} created!`);
  };

  return (
    <div className="p-8 space-y-8 bg-[#F4F7FE]">
      {/* 1. STATS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { label: t?.totalPersonal || "Total Personal", val: "40", trend: `2% ${t?.fromYesterday || "from yesterday"}`, color: "#4318ff", bg: "#F4F7FE", iconBg: "#E9EDF7" },
          { label: t?.totalOrg || "Total Org", val: "34", trend: `1% ${t?.fromPastWeek || "from past week"}`, color: "#ffb547", bg: "#FFF9F0", iconBg: "#FFF4E5" },
          { label: "Total Organization", val: "51", trend: `0.3% Down ${t?.fromYesterday || "from yesterday"}`, color: "#01b574", bg: "#E6FAF5", iconBg: "#D1F7ED", isDown: true },
          { label: t?.totalCollab || "Total Collab", val: "104", trend: `1.8% ${t?.fromYesterday || "from yesterday"}`, color: "#ee5d50", bg: "#FFF5F5", iconBg: "#FEEBEB" },
        ].map((item, i) => (
          <div 
            key={i} 
            onClick={() => handleCardClick(item.label)}
            className="bg-white p-6 rounded-[24px] flex items-center gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-indigo-100"
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center shrink-0" style={{backgroundColor: item.iconBg, color: item.color}}>
              <FolderKanban size={28} />
            </div>
            <div className="text-left">
              <p className="text-[#A3AED0] text-sm font-medium mb-1">{item.label}</p>
              <h2 className="text-3xl font-bold text-[#2B3674]">{item.val}</h2>
              <p className={`text-xs font-bold mt-1 flex items-center gap-1 ${item.isDown ? 'text-red-500' : 'text-green-500'}`}>
                <span>{item.isDown ? '↘' : '↗'}</span> {item.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* DEADLINES (PIE CHART) */}
        <div className="bg-white p-8 rounded-[24px] shadow-sm relative">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-[#2B3674]">{t?.deadlines || "Deadlines"}</h3>
            <MoreVertical size={20} className="text-[#A3AED0] cursor-pointer" />
          </div>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={90} paddingAngle={0} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={index} fill={entry.color} strokeWidth={0} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex justify-around p-4 bg-[#F4F7FE] rounded-2xl shadow-inner">
             {pieData.map((item, i) => (
               <div key={i} className="flex flex-col items-center">
                 <div className="flex items-center gap-2 mb-1">
                   <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></div>
                   <span className="text-xs font-bold text-[#A3AED0]">{item.name}</span>
                 </div>
                 <span className="text-lg font-bold text-[#2B3674]">{item.value}%</span>
               </div>
             ))}
          </div>
        </div>

        {/* TREND CHART */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[24px] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-[#2B3674]">{t?.trend || "Trend"}</h3>
            <div className="flex gap-2">
              <button className="bg-[#F4F7FE] text-[#4318FF] text-sm font-bold px-5 py-2.5 rounded-2xl flex items-center gap-2">
                <Calendar size={16} /> Weekly
              </button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E9EDF7" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#A3AED0', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#A3AED0', fontSize: 12}} />
                <Tooltip cursor={{fill: '#F4F7FE'}} />
                <Bar dataKey="published" name={t?.published || "Published"} fill="#4318FF" radius={[10, 10, 10, 10]} barSize={12} />
                <Bar dataKey="created" name={t?.created || "Created"} fill="#6AD2FF" radius={[10, 10, 10, 10]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RECENTLY ACTIVITY & ORGANIZATION (Sama seperti sebelumnya, hanya dibungkus fungsi ini) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[24px] shadow-sm">
          <div className="flex justify-between items-center mb-8 relative">
            <h3 className="text-xl font-bold text-[#2B3674]">{t?.recently || "Recently Activity"}</h3>
            <MoreVertical 
               size={20} 
               className="text-[#A3AED0] cursor-pointer hover:text-indigo-600" 
               onClick={() => setShowActivityMenu(!showActivityMenu)}
            />
             {showActivityMenu && (
               <div className="absolute right-0 top-8 w-40 bg-white shadow-xl rounded-xl border p-2 z-10 text-sm font-bold text-[#2B3674]">
                 <div className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer">Download PDF</div>
                 <div className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer">Refresh Data</div>
               </div>
             )}
          </div>
          {/* Table Content... (Disederhanakan agar tidak terlalu panjang, isi table sama persis) */}
          <table className="w-full">
            <thead>
              <tr className="text-[#A3AED0] border-b border-[#E9EDF7] uppercase text-[11px] font-bold tracking-widest">
                <th className="pb-4 text-left">User Info</th>
                <th className="pb-4 text-left">Activity</th>
                <th className="pb-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EDF7]">
              {[1, 2, 3].map((_, i) => (
                <tr key={i} className="group">
                  <td className="py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 shrink-0" />
                      <div>
                        <p className="font-bold text-[#2B3674]">User Name</p>
                        <p className="text-[11px] text-[#A3AED0] font-bold">Role Name</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 text-sm font-bold text-[#2B3674] italic">"Activity description..."</td>
                  <td className="py-5 text-center">
                    <span className="bg-green-100 text-green-600 px-4 py-1.5 rounded-full text-xs font-bold">Published</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ORGANIZATION SECTION */}
        <div className="bg-white p-8 rounded-[24px] shadow-sm">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-xl font-bold text-[#2B3674]">Organization</h3>
             <button onClick={handleAddNewOrg} className="text-[#4318FF] text-xs font-bold hover:underline flex items-center gap-1">
               <Plus size={14} /> Add New
             </button>
           </div>
           <div className="space-y-4">
              {[
                { name: "CMLABS HQ", count: "5 Active Projects", active: false },
                { name: "CMS Pegadaian", count: "24 Active Projects", active: true },
              ].map((org, i) => (
                <div key={i} className={`p-5 rounded-3xl flex items-center justify-between border-2 transition-all cursor-pointer ${org.active ? 'border-[#4318FF] bg-white shadow-md' : 'border-transparent hover:bg-[#F4F7FE]'}`}>
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
                        <FolderKanban size={24} />
                     </div>
                     <div>
                        <p className="font-bold text-[#2B3674]">{org.name}</p>
                        <p className="text-xs text-[#A3AED0] font-bold">{org.count}</p>
                     </div>
                   </div>
                   {org.active && <ChevronRight size={20} className="text-[#4318FF]" />}
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}