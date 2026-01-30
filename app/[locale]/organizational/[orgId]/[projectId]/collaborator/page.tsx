"use client";

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Search, Network, Plus, MoreHorizontal, Mail, Shield, LayoutGrid, Filter } from 'lucide-react';
import DashboardLayout from "../../../../../../components/DashboardLayout"; 

const collaborators = [
  { id: 1, name: 'Ethanielz V', role: 'Owner', email: 'ethan@cmlabs.co', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Putri Z', role: 'Editor', email: 'putri@cmlabs.co', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Alex M', role: 'Viewer', email: 'alex@gmail.com', status: 'Pending', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Sarah J', role: 'Editor', email: 'sarah@cmlabs.co', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=4' },
];

export default function CollaboratorPage() {
  const params = useParams();
  const locale = params.locale || 'en';
  const orgId = params.orgId || '1'; 
  const projectId = params.projectId || '1';
  const baseUrl = `/${locale}/organizational/${orgId}/${projectId}`;

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row gap-6 h-full min-h-[80vh]">
          {/* INNER SIDEBAR */}
          <div className="w-full md:w-[260px] bg-white rounded-[24px] shadow-sm p-6 flex flex-col border border-slate-100 shrink-0 h-fit">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-blue-200 shadow-md"><LayoutGrid className="text-white" size={28} /></div>
            <h2 className="text-xl font-bold text-slate-800 leading-tight">CMS CMLABS</h2>
            <p className="text-xs text-slate-400 mb-6 font-semibold uppercase tracking-wider">Project Detail</p>
            <div className="flex flex-col mb-6 pb-6 border-b border-slate-50">
                <div className="flex -space-x-2 mb-3">{[...Array(4)].map((_, i) => <img key={i} src={`https://i.pravatar.cc/150?u=x${i}`} className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="avatar" />)}<span className="text-[10px] text-slate-400 ml-3 font-bold">+ 9</span></div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full w-fit"><Network size={12} className="text-blue-500" /><span className="text-[11px] font-bold text-blue-500">14 members</span></div>
            </div>
            {/* MENU INNER - COLLABORATOR ACTIVE */}
            <div className="space-y-4">
                <Link href={baseUrl} className="block text-slate-400 font-bold pl-4 text-sm hover:text-blue-500 transition-colors">Project</Link>
                <div className="text-blue-600 font-bold border-l-[3px] border-blue-600 pl-3 text-sm cursor-pointer">Collaborator</div>
                <Link href={`${baseUrl}/setting`} className="block text-slate-400 font-bold pl-4 text-sm hover:text-blue-500 transition-colors">Setting</Link>
            </div>
          </div>

          {/* MAIN CONTENT: LIST COLLABORATOR */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold text-slate-800">Collaborators</h1></div>
            <div className="bg-white rounded-[24px] shadow-sm p-6 border border-slate-100">
                <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Search people..." className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" />
                    </div>
                    <button className="bg-[#3B82F6] hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-md"><Plus size={18} /> Invite People</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead><tr className="text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50"><th className="px-4 py-3">User</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-center">Action</th></tr></thead>
                        <tbody className="text-sm">
                            {collaborators.map((user) => (
                                <tr key={user.id} className="hover:bg-[#F8FAFC] border-b border-slate-50">
                                    <td className="px-4 py-4 flex items-center gap-3"><img src={user.avatar} className="w-9 h-9 rounded-full" /><span className="font-bold text-slate-700">{user.name}</span></td>
                                    <td className="px-4 py-4"><span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-2 py-1 rounded-md flex items-center gap-1 w-fit"><Shield size={12} className="text-blue-500"/>{user.role}</span></td>
                                    <td className="px-4 py-4 text-slate-500"><div className="flex items-center gap-2"><Mail size={14} className="opacity-50"/>{user.email}</div></td>
                                    <td className="px-4 py-4"><span className="text-[10px] font-bold uppercase px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">{user.status}</span></td>
                                    <td className="px-4 py-4 text-center"><button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><MoreHorizontal size={18}/></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
          </div>
      </div>
    </DashboardLayout>
  );
}