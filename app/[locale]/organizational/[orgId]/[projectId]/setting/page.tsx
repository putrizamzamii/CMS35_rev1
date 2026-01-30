"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Network, LayoutGrid, Trash2 } from 'lucide-react';
import DashboardLayout from "../../../../../../components/DashboardLayout"; 

export default function SettingPage() {
  const params = useParams();
  const locale = params.locale || 'en';
  const orgId = params.orgId || '1';
  const projectId = params.projectId || '1';
  const baseUrl = `/${locale}/organizational/${orgId}/${projectId}`;

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row h-full min-h-[85vh] bg-[#F8F9FB]">
          {/* INNER SIDEBAR */}
          <div className="w-full md:w-[260px] bg-white border-r border-slate-100 flex flex-col shrink-0 p-6 h-auto md:min-h-screen">
            <div className="w-12 h-12 bg-[#3B82F6] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-50"><LayoutGrid className="text-white" size={24} /></div>
            <h2 className="text-lg font-black text-slate-900 leading-tight">CMS</h2>
            <p className="text-[11px] text-slate-400 mb-6 font-bold uppercase tracking-wider">Owner</p>
            <div className="flex flex-col mb-8 pb-6 border-b border-slate-50">
                <div className="flex -space-x-1.5 mb-3 items-center">{[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=x${i}`} className="w-7 h-7 rounded-full border-2 border-white shadow-sm" alt="avatar" />)}<span className="text-[9px] text-slate-400 ml-3 font-bold tracking-tighter">+ 9 mores</span></div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-[#F0F7FF] border border-[#E0F0FF] rounded-full w-fit"><Network size={10} className="text-[#3B82F6]" /><span className="text-[9px] font-black text-[#3B82F6] uppercase">14 members</span></div>
            </div>
            <div className="space-y-5">
                <Link href={baseUrl} className="block text-slate-400 font-bold text-[13px] hover:text-blue-500 transition-colors pl-1">Project</Link>
                <Link href={`${baseUrl}/collaborator`} className="block text-slate-400 font-bold text-[13px] hover:text-blue-500 transition-colors pl-1">Collaborator</Link>
                <div className="flex items-center text-[#3B82F6] font-black text-[13px] border-r-4 border-[#3B82F6] -mr-6 pr-4 cursor-pointer">Setting</div>
            </div>
          </div>

          {/* KONTEN SETTING */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10">
            <div className="max-w-[900px] mx-auto w-full">
                <div className="flex items-center justify-between mb-8"><h1 className="text-xl font-black text-slate-900 tracking-tighter">Setting</h1></div>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 mb-6">
                    <div className="px-7 py-3.5 border-b border-slate-50 bg-[#FCFDFF]"><h3 className="font-black text-slate-900 text-[9px] uppercase tracking-[0.15em]">Information</h3></div>
                    <div className="divide-y divide-slate-50 px-7">
                        <div className="flex items-center py-4"><span className="w-1/3 text-[11px] font-bold text-slate-400">Organization ID</span><span className="text-[11px] font-black text-slate-800">12546</span></div>
                        <div className="flex items-center py-4 justify-between"><div className="flex items-center w-full"><span className="w-1/3 text-[11px] font-bold text-slate-400">Organization Name</span><span className="text-[11px] font-black text-slate-800">CMS</span></div><span className="text-[10px] font-bold text-blue-600 cursor-pointer hover:underline">Change Name</span></div>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7">
                    <h3 className="font-black text-red-500 text-[9px] uppercase tracking-widest mb-3">Danger Zone</h3>
                    <div className="border border-slate-100 rounded-xl p-4 flex justify-between items-center bg-[#FAFAFA]">
                        <div><h4 className="font-black text-red-500 text-xs mb-1">Delete Organization</h4><p className="text-[10px] text-slate-400">If you delete the organization, it will be permanently deleted.</p></div>
                        <button className="w-8 h-8 flex items-center justify-center bg-[#FFF1F1] text-[#EF4444] rounded-lg"><Trash2 size={14} /></button>
                    </div>
                </div>
            </div>
          </div>
      </div>
    </DashboardLayout>
  );
}