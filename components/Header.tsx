
import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, ChevronDown, Zap, PauseCircle, X, Check } from 'lucide-react';
import { UserStatus, Notification } from '../types';
import { STATUS_CONFIG, NOTIFICATIONS } from '../data/mockData';
import { cn } from '../lib/utils';

const StatusDropdown: React.FC = () => {
    const [userStatus, setUserStatus] = useState<UserStatus>('online');
    const [isStatusOpen, setIsStatusOpen] = useState(false);
  
    return (
      <div className="relative">
        <button onClick={() => setIsStatusOpen(!isStatusOpen)} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-full border border-slate-200 transition-colors">
          <div className={cn("w-2.5 h-2.5 rounded-full", STATUS_CONFIG[userStatus].color)} />
          <span className="text-sm font-medium text-slate-700 hidden md:inline">{STATUS_CONFIG[userStatus].label.split(' ')[0]}</span>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </button>
        {isStatusOpen && (
          <div className="absolute top-full mt-2 left-0 w-56 bg-white border border-slate-200 rounded-lg shadow-xl z-50 py-2">
            {(Object.keys(STATUS_CONFIG) as UserStatus[]).map((status) => {
              const config = STATUS_CONFIG[status];
              const Icon = config.icon;
              return (
                <button key={status} onClick={() => { setUserStatus(status); setIsStatusOpen(false); }} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900">
                  <Icon className="w-4 h-4" /> <span>{config.label}</span> {userStatus === status && <Check className="w-4 h-4 ml-auto text-indigo-500" />}
                </button>
              )
            })}
          </div>
        )}
      </div>
    );
};

const NotificationDropdown: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />}
            </button>
            {isOpen && (
                <div className="absolute top-full mt-2 right-0 w-80 bg-white border border-slate-200 rounded-lg shadow-xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                        <h4 className="font-bold text-slate-800">Notifications</h4>
                        {unreadCount > 0 && <button onClick={markAllAsRead} className="text-xs font-medium text-indigo-600 hover:text-indigo-800">Mark all as read</button>}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length > 0 ? (
                            notifications.map(notif => (
                                <a href={notif.link} key={notif.id} className={cn("block p-4 border-b border-slate-100 hover:bg-slate-50", !notif.read && "bg-indigo-50/50")}>
                                    <div className="flex items-start gap-3">
                                        {!notif.read && <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></div>}
                                        <p className="text-sm text-slate-700 flex-1" dangerouslySetInnerHTML={{ __html: notif.text }} />
                                    </div>
                                    <p className={cn("text-xs text-slate-400 mt-1", !notif.read && "pl-5")}>{notif.time}</p>
                                </a>
                            ))
                        ) : (
                            <p className="p-6 text-center text-sm text-slate-500">No new notifications.</p>
                        )}
                    </div>
                    <div className="p-2 bg-slate-50 text-center">
                        <a href="#" className="text-sm font-medium text-indigo-600 hover:underline">View all notifications</a>
                    </div>
                </div>
            )}
        </div>
    );
};

const Header: React.FC = () => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0">
            <div className="flex items-center gap-4">
                <StatusDropdown />
                <div className="h-6 w-px bg-slate-200 mx-2 hidden md:block" />
                <div className="relative w-72 hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search jobs, brands, files..." className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"/>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                        <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-500">⌘</kbd>
                        <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-500">K</kbd>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <NotificationDropdown />
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                    <div className="text-right leading-tight hidden sm:block">
                        <p className="text-sm font-bold text-slate-900">Alex D.</p>
                        <p className="text-xs font-medium text-emerald-600">Top Rated Talent</p>
                    </div>
                    <img src="https://i.pravatar.cc/150?u=alex" alt="Avatar" className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm" />
                </div>
            </div>
        </header>
    );
};

export default Header;