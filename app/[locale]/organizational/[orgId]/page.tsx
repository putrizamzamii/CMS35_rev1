"use client";

import React from 'react';
import Link from 'next/link'; 
import { useParams } from 'next/navigation'; 
import { Search, Network, PlusCircle, ExternalLink, Trash2, LayoutGrid } from 'lucide-react';
import DashboardLayout from "../../../../components/DashboardLayout"; 

const projects = [
  { id: 1, name: 'CMS CMLABS', role: 'Super Admin', update: '03 Minute ago', members: 14, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
  { id: 2, name: 'CMS Pengadaian', role: 'Editor', update: '20 Hours ago', members: 14, color: 'text-amber-500 bg-amber-50 border-amber-100' },
  { id: 3, name: 'CMS Polinema', role: 'SEO Manager', update: '30 Nov 2025, 10.00', members: 14, color: 'text-blue-500 bg-blue-50 border-blue-100' },
];

export default function OrganizationalDetailPage() {
  const params = useParams();
  const locale = params.locale || 'en';
  const orgId = params.orgId || '1'; 

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row gap-6 h-full min-h-[80vh]">
          {/* Panel Kiri */}
          <div className="w-full md:w-[260px] bg-white rounded-[24px] shadow-sm p-6 flex flex-col border border-slate-100 shrink-0 h-fit">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-blue-200 shadow-md">
               <LayoutGrid className="text-white" size={28} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 leading-tight">CMS</h2>
            <p className="text-xs text-slate-400 mb-6 font-semibold uppercase tracking-wider">Owner</p>
            <div className="flex flex-col mb-6 pb-6 border-b border-slate-50">
                <div className="flex -space-x-2 mb-3">
                    {[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=x${i}`} className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="avatar" />)}
                    <span className="text-[10px] text-slate-400 flex items-center ml-3 font-bold">+ 9 mores</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full w-fit">
                    <Network size={12} className="text-blue-500" />
                    <span className="text-[11px] font-bold text-blue-500">14 members</span>
                </div>
            </div>
            <div className="space-y-4">
                <div className="text-blue-600 font-bold border-l-[3px] border-blue-600 pl-3 text-sm cursor-pointer">Project</div>
                <div className="text-slate-400 font-bold pl-4 text-sm cursor-pointer hover:text-blue-500">Collaborator</div>
                <div className="text-slate-400 font-bold pl-4 text-sm cursor-pointer hover:text-blue-500">Setting</div>
            </div>
          </div>

          {/* Panel Kanan */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold text-slate-800 tracking-tight">Project List</h1></div>
            <div className="bg-white rounded-[24px] shadow-sm p-6 border border-slate-100">
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Search projects..." className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
                    </div>
                    <button className="bg-[#3B82F6] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold text-sm shadow-md"><PlusCircle size={18} /> Create Project</button>
                </div>
                <div className="space-y-3">
                    {projects.map((proj) => (
                        <div key={proj.id} className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr_1fr_100px] items-center px-6 py-4 bg-[#F8FAFC] rounded-[20px] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all group gap-4 sm:gap-0">
                            <Link href={`/${locale}/organizational/${orgId}/${proj.id}`} className="flex items-center gap-4 cursor-pointer group/item">
                                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center shrink-0 shadow-sm"><LayoutGrid className="text-white" size={20} /></div>
                                <div className="flex flex-col">
                                    <h3 className="font-bold text-slate-800 text-sm group-hover/item:text-blue-600">{proj.name}</h3>
                                    <div className={`w-fit px-2 py-0.5 rounded-[6px] text-[9px] font-bold uppercase border mt-1.5 ${proj.color}`}>{proj.role}</div>
                                </div>
                            </Link>
                            <div className="text-xs text-slate-500 font-medium">{proj.update}</div>
                            <div className="flex flex-col">
                                <div className="flex -space-x-2 mb-1">{[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=e${proj.id}${i}`} className="w-7 h-7 rounded-full border border-white" alt="avatar" />)}</div>
                                <span className="text-[10px] font-bold text-blue-500">{proj.members} members</span>
                            </div>
                            <div className="flex justify-center gap-2"><button className="p-2 bg-[#FFFBEB] text-yellow-500 rounded-xl"><ExternalLink size={16} /></button><button className="p-2 bg-[#FEF2F2] text-red-500 rounded-xl"><Trash2 size={16} /></button></div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
      </div>
    </DashboardLayout>
  );
}