
import React from 'react';
import { Filter, Plus, FolderOpen, MoreHorizontal, FileText, ImageIcon, FileType, Download } from 'lucide-react';
import { ASSETS } from '../../data/mockData';
import { cn } from '../../lib/utils';

const AssetsView: React.FC = () => (
    <div className="h-full flex flex-col bg-slate-50">
        <div className="p-6 border-b border-slate-200 bg-white flex items-center justify-between">
            <div>
                <h2 className="text-xl font-bold text-slate-900">Asset Library</h2>
                <p className="text-sm text-slate-500">Centralized brand kits, templates, and project files.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"><Filter className="w-4 h-4"/> Filter</button>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"><Plus className="w-4 h-4"/> Upload</button>
            </div>
        </div>
        <div className="flex-1 overflow-y-auto p-8">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Pinned Folders</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {ASSETS.folders.map(folder => (
                    <div key={folder.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-indigo-500 hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between mb-4">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white", folder.color)}><FolderOpen className="w-6 h-6" /></div>
                            <MoreHorizontal className="w-5 h-5 text-slate-300 group-hover:text-slate-500" />
                        </div>
                        <h4 className="font-semibold text-slate-900 truncate">{folder.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1"><span>{folder.items} items</span>•<span>Updated {folder.updated}</span></div>
                    </div>
                ))}
            </div>
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Recent Files</h3>
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3 hidden md:table-cell">Size</th>
                                <th className="px-6 py-3 hidden lg:table-cell">Last Modified</th>
                                <th className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {ASSETS.recents.map(file => {
                                let Icon = FileText;
                                let color = 'text-slate-500';
                                if (file.type === 'figma') { Icon = FileType; color = 'text-purple-500'; }
                                if (file.type === 'image') { Icon = ImageIcon; color = 'text-blue-500'; }
                                if (file.type === 'pdf') { Icon = FileText; color = 'text-red-500'; }
                                return (
                                    <tr key={file.id} className="hover:bg-slate-50 group">
                                        <td className="px-6 py-4 flex items-center gap-3 font-medium text-slate-900"><Icon className={cn("w-5 h-5", color)} /> {file.name}</td>
                                        <td className="px-6 py-4 text-slate-500 hidden md:table-cell">{file.size}</td>
                                        <td className="px-6 py-4 text-slate-500 hidden lg:table-cell">{file.updated}</td>
                                        <td className="px-6 py-4 text-right"><button className="p-2 hover:bg-slate-200 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><Download className="w-4 h-4 text-slate-500"/></button></td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);

export default AssetsView;
