"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Search, PlusCircle, ExternalLink, Trash2, SlidersHorizontal, LayoutGrid } from 'lucide-react';
import DashboardLayout from "../../../components/DashboardLayout"; 

const organizations = [
  { id: 1, name: 'CMS', role: 'Owner', members: 14, logo: 'bg-blue-500' },
  { id: 2, name: 'SEQUENCE', role: 'Owner', members: 14, logo: 'bg-black' },
  { id: 3, name: 'DIGI RAYA', role: 'Owner', members: 3, logo: 'bg-white border border-slate-200' },
  { id: 4, name: 'CMLABS', role: 'Owner', members: 3, logo: 'bg-blue-500' },
  { id: 5, name: 'PBL FV UB', role: 'Collaborator', members: 201, logo: 'bg-blue-900', isUni: true },
  { id: 6, name: 'PBL POLINEMA', role: 'Collaborator', members: 201, logo: 'bg-blue-900', isUni: true },
];

export default function OrganizationalPage() {
  const params = useParams();
  const locale = params.locale || 'en';

  return (
    <DashboardLayout>
      <div className="w-full max-w-[1400px]">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 tracking-tight">Organizational Project</h1>
        <div className="bg-white rounded-[24px] shadow-sm p-8 border border-slate-100">
          <div className="flex justify-between gap-4 mb-8">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input type="text" placeholder="Search organizations..." className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
            </div>
            <button className="bg-[#3B82F6] hover:bg-blue-600 text-white px-7 py-3 rounded-xl flex items-center gap-2.5 font-bold text-sm shadow-md transition-all">
              <PlusCircle size={20} /> Create Organization
            </button>
          </div>

          <div className="grid grid-cols-[1fr_240px_120px] px-8 mb-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            <div>Organizational Name</div>
            <div>Collaborator</div>
            <div className="text-center">Action</div>
          </div>

          <div className="space-y-4">
            {organizations.map((org) => (
              <div key={org.id} className="grid grid-cols-[1fr_240px_120px] items-center px-8 py-5 bg-[#F8FAFC] rounded-[20px] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all group">
                <Link href={`/${locale}/organizational/${org.id}`} className="flex items-center gap-5 cursor-pointer group/link">
                  <div className={`w-12 h-12 ${org.logo} rounded-xl flex items-center justify-center shadow-sm shrink-0`}>
                    {org.isUni ? <div className="bg-yellow-500 w-8 h-8 rounded-full border-2 border-white shadow-sm" /> : <LayoutGrid className="text-white opacity-80" size={24} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-[15px] group-hover/link:text-blue-600 transition-colors">{org.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 font-bold uppercase">{org.role}</p>
                  </div>
                </Link>
                <div className="flex flex-col gap-1">
                  <div className="flex -space-x-2 mb-1">
                    {[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=org${org.id}-${i}`} className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="avatar" />)}
                    <span className="text-[10px] text-slate-400 flex items-center ml-4 font-bold">+ 9 mores</span>
                  </div>
                  <span className="text-[10px] font-bold text-blue-500">{org.members} members</span>
                </div>
                <div className="flex justify-center gap-3">
                  <button className="p-2.5 bg-[#FFFBEB] text-yellow-500 rounded-xl border border-yellow-100"><ExternalLink size={18} /></button>
                  <button className="p-2.5 bg-[#FEF2F2] text-red-500 rounded-xl border border-red-100"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}