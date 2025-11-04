
import React, { useState } from 'react';
import { Plus, Search, Clock, MoreVertical, MessageSquare, Send, Mic, Paperclip as AttachIcon } from 'lucide-react';
import { MESSAGES, STATUS_CONFIG } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { UserStatus } from '../../types';

const MessagesView: React.FC = () => {
  const [activeMessageId, setActiveMessageId] = useState<number>(1);
  const activeThread = MESSAGES.find(m => m.id === activeMessageId);

  return (
    <div className="h-full flex bg-white">
        {/* Thread List */}
        <div className="w-80 border-r border-slate-200 flex flex-col">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between shrink-0">
                <h2 className="font-bold text-slate-900">Messages</h2>
                <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md"><Plus className="w-5 h-5"/></button>
            </div>
            <div className="p-3">
                <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Filter messages..." className="w-full pl-9 pr-4 py-2 bg-slate-100 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all"/></div>
            </div>
            <div className="flex-1 overflow-y-auto">
                {MESSAGES.map(msg => (
                    <div key={msg.id} onClick={() => setActiveMessageId(msg.id)} className={cn("p-4 flex gap-3 cursor-pointer hover:bg-slate-50 border-l-4", activeMessageId === msg.id ? "bg-indigo-50/50 border-indigo-600" : "border-transparent")}>
                        <div className="relative shrink-0">
                            {msg.avatar ? <img src={msg.avatar} className="w-10 h-10 rounded-full bg-slate-200" alt={msg.from} /> : <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">{msg.initial}</div>}
                            {msg.status && <span className={cn("absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white", STATUS_CONFIG[msg.status as UserStatus]?.color || 'bg-slate-400')} />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-1"><h4 className={cn("text-sm truncate", msg.unread > 0 ? "font-bold text-slate-900" : "font-medium text-slate-700")}>{msg.from}</h4><span className="text-xs text-slate-500 ml-2 shrink-0">{msg.time}</span></div>
                            <p className={cn("text-sm truncate", msg.unread > 0 ? "font-semibold text-slate-800" : "text-slate-500")}>{msg.preview}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
            {activeThread ? (
                <>
                    <div className="p-4 border-b border-slate-200 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-3">
                             {activeThread.avatar ? <img src={activeThread.avatar} className="w-8 h-8 rounded-full bg-slate-200" alt={activeThread.from}/> : <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">{activeThread.initial}</div>}
                             <h3 className="font-bold text-slate-900">{activeThread.from}</h3>
                        </div>
                        <div className="flex gap-2 text-slate-400"><button className="p-2 hover:bg-slate-100 rounded-full"><Clock className="w-5 h-5" /></button><button className="p-2 hover:bg-slate-100 rounded-full"><MoreVertical className="w-5 h-5" /></button></div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
                        {activeThread.thread.length === 0 ? (
                            <div className="flex h-full items-center justify-center text-slate-500 flex-col gap-2">
                                <MessageSquare className="w-12 h-12 opacity-20" />
                                <p>No messages yet. Start the conversation!</p>
                            </div>
                        ) : activeThread.thread.map(t => (
                            <div key={t.id} className={cn("flex", t.sender === 'me' ? "justify-end" : "justify-start")}>
                                <div className={cn("max-w-[70%] rounded-2xl px-4 py-3", t.sender === 'me' ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm")}>
                                    <p className="text-sm leading-relaxed">{t.text}</p>
                                    <p className={cn("text-[10px] mt-2", t.sender === 'me' ? "text-indigo-200" : "text-slate-400")}>{t.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t border-slate-200 bg-white shrink-0">
                        <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-2">
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-200 rounded-lg transition-colors"><AttachIcon className="w-5 h-5" /></button>
                            <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-slate-800 placeholder:text-slate-400" />
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-200 rounded-lg transition-colors"><Mic className="w-5 h-5" /></button>
                            <button className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"><Send className="w-4 h-4" /></button>
                        </div>
                    </div>
                </>
            ) : <div className="flex-1 flex items-center justify-center text-slate-400">Select a thread</div>}
        </div>
    </div>
  );
};

export default MessagesView;
