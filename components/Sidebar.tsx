import React from 'react';
import { LayoutDashboard, Inbox, Briefcase, CheckCircle2, MessageSquare, FolderOpen, Calendar as CalendarIcon, DollarSign, Award, Settings, Zap } from 'lucide-react';
import { ViewTab } from '../types';
import { cn } from '../lib/utils';
import { INBOX_JOBS, MESSAGES, ACTIVE_PROJECTS } from '../data/mockData';

interface SidebarItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    badge?: string | number | null;
    onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, badge, onClick }) => (
    <button onClick={onClick} className={cn("group flex items-center w-full gap-3 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200", active ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200")}>
      <Icon className={cn("w-5 h-5", active ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-400")} />
      <span className="flex-1 text-left">{label}</span>
      {badge ? <span className={cn("px-2 py-0.5 rounded-full text-xs font-semibold", active ? "bg-indigo-500/20 text-indigo-300" : "bg-slate-700 text-slate-300")}>{badge}</span> : null}
    </button>
);

interface SidebarProps {
    activeTab: ViewTab;
    setActiveTab: (tab: ViewTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const totalActiveProjects = ACTIVE_PROJECTS.todo.length + ACTIVE_PROJECTS.in_progress.length + ACTIVE_PROJECTS.review.length;
    const reviewQueueCount = ACTIVE_PROJECTS.review.length;
    
    return (
        <div className="w-64 bg-slate-900 flex flex-col border-r border-slate-800 flex-shrink-0">
            <div className="p-5">
                <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-indigo-100 fill-current" />
                    </div>
                    Velocity OS
                </div>
            </div>
            <div className="flex-1 px-3 py-4 space-y-8 overflow-y-auto">
                <div className="space-y-1">
                    <div className="px-3 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Workspace</div>
                    <SidebarItem icon={Inbox} label="Job Inbox" badge={INBOX_JOBS.length} active={activeTab === 'inbox'} onClick={() => setActiveTab('inbox')} />
                    <SidebarItem icon={Briefcase} label="Active Projects" badge={totalActiveProjects} active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
                    <SidebarItem icon={CheckCircle2} label="Review Queue" badge={reviewQueueCount > 0 ? reviewQueueCount : null} active={activeTab === 'review'} onClick={() => setActiveTab('review')} />
                </div>
                <div className="space-y-1">
                    <div className="px-3 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Manage</div>
                    <SidebarItem icon={MessageSquare} label="Messages" badge={MESSAGES.filter(m => m.unread > 0).length || null} active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
                    <SidebarItem icon={FolderOpen} label="Asset Library" active={activeTab === 'assets'} onClick={() => setActiveTab('assets')} />
                    <SidebarItem icon={CalendarIcon} label="Calendar" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />
                </div>
                <div className="space-y-1">
                    <div className="px-3 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Growth</div>
                    <SidebarItem icon={DollarSign} label="Earnings" active={activeTab === 'earnings'} onClick={() => setActiveTab('earnings')} />
                    <SidebarItem icon={Award} label="Quality Scores" active={activeTab === 'quality'} onClick={() => setActiveTab('quality')} />
                </div>
            </div>
            <div className="p-4 border-t border-slate-800">
                <SidebarItem icon={Settings} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
            </div>
      </div>
    );
};

export default Sidebar;
