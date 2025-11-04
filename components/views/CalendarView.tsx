import React from 'react';
import { ChevronDown, PauseCircle, Briefcase, CheckSquare, Clock } from 'lucide-react';
import { format, addDays, startOfToday, isToday, isTomorrow } from 'date-fns';
import { CALENDAR_EVENTS, ACTIVE_PROJECTS, PROJECT_DETAILS } from '../../data/mockData';
import { CalendarEvent } from '../../types';
import { cn } from '../../lib/utils';

const CalendarView: React.FC = () => {
    const allProjects = [...ACTIVE_PROJECTS.todo, ...ACTIVE_PROJECTS.in_progress, ...ACTIVE_PROJECTS.review];
    const projectMilestoneEvents: CalendarEvent[] = Object.entries(PROJECT_DETAILS)
        .flatMap(([projectId, details]) => {
            const project = allProjects.find(p => p.id === parseInt(projectId));
            if (!project || !details.timeline) return [];
            
            return details.timeline
              .filter(m => !m.completed)
              .map((milestone): CalendarEvent => ({
                id: 100 + milestone.id + parseInt(projectId), // generate unique id
                title: `${project.title}: ${milestone.title}`,
                type: milestone.isBuffer ? 'focus' : 'milestone',
                start: milestone.dueDate,
                duration: milestone.isBuffer ? 120 : 0, // buffer can be 2 hours
                color: milestone.isBuffer ? 'bg-amber-500' : 'bg-sky-500',
            }));
        });

    const allEvents = [...CALENDAR_EVENTS, ...projectMilestoneEvents];

    return (
        <div className="h-full flex flex-col bg-slate-50">
            <div className="p-6 border-b border-slate-200 bg-white flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Agenda</h2>
                    <p className="text-sm text-slate-500">Your upcoming deadlines and focus blocks.</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-800">{format(new Date(), 'MMMM yyyy')}</span>
                    <div className="flex">
                        <button className="px-3 py-2 bg-white border border-slate-300 rounded-l-lg text-slate-700 hover:bg-slate-50"><ChevronDown className="w-4 h-4 rotate-90" /></button>
                        <button className="px-3 py-2 bg-white border-y border-slate-300 text-slate-700 hover:bg-slate-50 font-medium">Today</button>
                        <button className="px-3 py-2 bg-white border border-slate-300 rounded-r-lg text-slate-700 hover:bg-slate-50"><ChevronDown className="w-4 h-4 -rotate-90" /></button>
                    </div>
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full space-y-8">
                {[startOfToday(), addDays(startOfToday(), 1), addDays(startOfToday(), 2)].map((day, idx) => (
                    <div key={idx}>
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                            {isToday(day) ? 'Today' : isTomorrow(day) ? 'Tomorrow' : format(day, 'EEEE')}
                            <span className="text-sm font-normal text-slate-500">{format(day, 'MMM d')}</span>
                        </h3>
                        <div className="space-y-2">
                            {allEvents.filter(e => e.start.getDate() === day.getDate()).sort((a,b) => a.start.getTime() - b.start.getTime()).map(event => (
                                <div key={event.id} className="flex gap-4 group">
                                    <div className="w-16 text-right text-sm text-slate-500 py-4">{format(event.start, 'h:mm a')}</div>
                                    <div className={cn("flex-1 p-4 rounded-xl border-l-4 bg-white shadow-sm flex items-center justify-between transition-all hover:shadow-md",
                                        event.type === 'deadline' ? 'border-red-500' :
                                        event.type === 'focus' ? 'border-purple-500' :
                                        event.type === 'milestone' ? 'border-sky-500' :
                                        'border-indigo-500'
                                    )}>
                                        <div>
                                            <h4 className="font-bold text-slate-800">{event.title}</h4>
                                            {event.duration > 0 && <p className="text-xs text-slate-500 mt-1">{event.duration < 60 ? `${event.duration} mins` : `${event.duration / 60} hour(s)`}</p>}
                                        </div>
                                        {event.type === 'deadline' && <div className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full uppercase tracking-wider">Deadline</div>}
                                        {event.type === 'focus' && <div className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1"><PauseCircle className="w-3 h-3"/> Focus</div>}
                                        {event.type === 'milestone' && <div className="px-3 py-1 bg-sky-100 text-sky-700 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1"><Briefcase className="w-3 h-3"/> Milestone</div>}
                                        {event.type === 'meeting' && <div className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1"><CheckSquare className="w-3 h-3"/> Meeting</div>}

                                    </div>
                                </div>
                            ))}
                            {allEvents.filter(e => e.start.getDate() === day.getDate()).length === 0 && <p className="text-slate-400 italic ml-20 py-4">No events scheduled.</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarView;