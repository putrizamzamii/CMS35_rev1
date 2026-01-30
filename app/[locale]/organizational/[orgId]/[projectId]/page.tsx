"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Network, LayoutGrid, Trash2 } from 'lucide-react';
import DashboardLayout from "../../../../../components/DashboardLayout";

export default function ProjectDetailPage() {
  const params = useParams();
  const locale = params.locale || 'en';
  const orgId = params.orgId || '1';
  const projectId = params.projectId || '1';
  const baseUrl = `/${locale}/organizational/${orgId}/${projectId}`;

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row h-full min-h-[85vh] bg-[#F8F9FB]">
          
          {/* INNER SIDEBAR (Panel Kiri) */}
          <div className="w-full md:w-[260px] bg-white border-r border-slate-100 flex flex-col shrink-0 p-6 h-auto md:min-h-screen">
            <div className="w-12 h-12 bg-[#3B82F6] rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-50"><LayoutGrid className="text-white" size={24} /></div>
            <h2 className="text-lg font-black text-slate-900 leading-tight">CMS</h2>
            <p className="text-[11px] text-slate-400 mb-6 font-bold uppercase tracking-wider">Owner</p>
            <div className="flex flex-col mb-8 pb-6 border-b border-slate-50">
                <div className="flex -space-x-1.5 mb-3 items-center">{[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=x${i}`} className="w-7 h-7 rounded-full border-2 border-white shadow-sm" alt="avatar" />)}<span className="text-[9px] text-slate-400 ml-3 font-bold tracking-tighter">+ 9 mores</span></div>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-[#F0F7FF] border border-[#E0F0FF] rounded-full w-fit"><Network size={10} className="text-[#3B82F6]" /><span className="text-[9px] font-black text-[#3B82F6] uppercase">14 members</span></div>
            </div>
            {/* Menu Navigasi Inner */}
            <div className="space-y-5">
                <div className="flex items-center text-[#3B82F6] font-black text-[13px] border-r-4 border-[#3B82F6] -mr-6 pr-4 cursor-pointer">Project</div>
                <Link href={`${baseUrl}/collaborator`} className="block text-slate-400 font-bold text-[13px] hover:text-blue-500 transition-colors pl-1">Collaborator</Link>
                <Link href={`${baseUrl}/setting`} className="block text-slate-400 font-bold text-[13px] hover:text-blue-500 transition-colors pl-1">Setting</Link>
            </div>
          </div>

          {/* KONTEN KANAN (UI RAPI) */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10">
            <div className="max-w-[900px] mx-auto w-full">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-xl font-black text-slate-900 tracking-tighter">Organizational Project <span className="mx-1 text-slate-200 font-light">/</span> <span className="font-bold text-slate-400">CMS CMLABS</span></h1>
                <button className="bg-[#3B82F6] hover:bg-blue-600 text-white px-7 py-2 rounded-lg font-black text-[11px] shadow-lg shadow-blue-100 transition-all active:scale-95">Enter Project</button>
              </div>

              {/* Info Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
                <div className="px-7 py-3.5 border-b border-slate-50 bg-[#FCFDFF]"><h3 className="font-black text-slate-900 text-[9px] uppercase tracking-[0.15em]">Information</h3></div>
                <div className="divide-y divide-slate-50 px-7">
                    <div className="flex items-center py-4"><span className="w-1/3 text-[11px] font-bold text-slate-400">Project ID</span><span className="text-[11px] font-black text-slate-800">12546</span></div>
                    <div className="flex items-center py-4"><span className="w-1/3 text-[11px] font-bold text-slate-400">Project Name</span><span className="text-[11px] font-black text-slate-800">CMS CMLABS</span></div>
                    <div className="flex items-center py-4"><span className="w-1/3 text-[11px] font-bold text-slate-400">Last Update</span><span className="text-[11px] font-black text-slate-800">03 Minute ago</span></div>
                    <div className="flex items-center py-4"><span className="w-1/3 text-[11px] font-bold text-slate-400">Status Projects</span><span className="px-3 py-1 bg-[#E8EFFF] text-[#5C7CFA] text-[8px] font-black rounded uppercase tracking-widest border border-[#D0DFFF]">Processing</span></div>
                </div>
              </div>

              {/* Custom Domain */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7 mb-6">
                <h3 className="font-black text-[#F59E0B] text-[9px] uppercase tracking-widest mb-3">Custom Domain</h3>
                <div className="flex items-center justify-between bg-[#F9FAFB] p-4 rounded-xl border border-slate-100"><span className="font-black text-slate-800 text-xs">cms-cmlabs.cmscmlabs.com</span><span className="px-3 py-1 bg-[#FFF9E6] text-[#D97706] text-[8px] font-black rounded uppercase tracking-widest border border-[#FFECB3]">Processing</span></div>
              </div>

              {/* Danger Zone */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7 mb-20">
                <h3 className="font-black text-red-500 text-[9px] uppercase tracking-widest mb-7">Danger Zone</h3>
                <div className="flex justify-between items-center gap-8"><div className="flex-1"><h4 className="font-black text-red-500 text-xs mb-1">Delete Project</h4><p className="text-[11px] text-slate-400 font-bold leading-relaxed">If you delete organization, it will be permanently deleted and you cannot recover it.</p></div><button className="w-9 h-9 flex items-center justify-center bg-[#FFF1F1] hover:bg-red-100 text-[#EF4444] rounded-xl border border-[#FFE4E4]"><Trash2 size={16} /></button></div>
              </div>
            </div>
          </div>
      </div>
    </DashboardLayout>
  );
}