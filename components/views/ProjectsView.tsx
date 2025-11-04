import React from 'react';
import { MoreHorizontal, CheckCircle2, Clock, Briefcase, LayoutDashboard, FolderOpen, MessageSquare, UploadCloud, ArrowRight, CalendarPlus, Circle, AlertCircle, Coffee } from 'lucide-react';
import { format, isPast } from 'date-fns';
import { ACTIVE_PROJECTS, PROJECT_DETAILS } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { Project, Milestone } from '../../types';

const ProjectsRightRail: React.FC<{ selectedProjectId: number | null }> = ({ selectedProjectId }) => {
    if (!selectedProjectId) {
        return (
            <div className="h-full flex flex-col bg-white">
                <div className="p-6 border-b border-slate-200 bg-slate-50">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                        <Briefcase className="w-4 h-4" /> Active Project Context
                    </div>
                    <p className="text-slate-600 text-sm">Select a project card on the left to see specific details, upload deliverables, or chat with the PM.</p>
                </div>
                <div className="flex-1 flex items-center justify-center p-6 text-center">
                    <div className="text-slate-400 space-y-4">
                        <LayoutDashboard className="w-12 h-12 mx-auto opacity-50" />
                        <p>Power tools for the selected project will appear here.</p>
                    </div>
                </div>
            </div>
        );
    }

    const allProjects = [...ACTIVE_PROJECTS.todo, ...ACTIVE_PROJECTS.in_progress, ...ACTIVE_PROJECTS.review];
    const project = allProjects.find(p => p.id === selectedProjectId);
    const details = PROJECT_DETAILS[selectedProjectId];

    if (!project) {
        return (
             <div className="h-full flex items-center justify-center p-6 text-center bg-white">
                <p>Project not found.</p>
             </div>
        );
    }
    
    const getAction = () => {
        if (ACTIVE_PROJECTS.todo.find(p => p.id === project.id)) return { text: 'Start Project', icon: ArrowRight };
        if (ACTIVE_PROJECTS.in_progress.find(p => p.id === project.id)) return { text: 'Submit for Review', icon: UploadCloud };
        if (ACTIVE_PROJECTS.review.find(p => p.id === project.id)) return { text: 'Upload New Version', icon: UploadCloud };
        return { text: 'View Project', icon: ArrowRight };
    };

    const action = getAction();

    return (
        <div className="h-full flex flex-col bg-white">
            <div className="p-6 border-b border-slate-200">
                <p className="text-sm font-bold text-indigo-600 mb-1">{project.client}</p>
                <h2 className="text-xl font-bold text-slate-900 leading-tight">{project.title}</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                 {project.progress !== undefined && (
                  <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Progress</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-medium text-slate-600">
                        <span>{project.sla_status === 'danger' ? 'Urgent' : project.sla_status === 'warning' ? 'At Risk' : 'On Track'}</span>
                        <span>{project.time_left} left</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className={cn("h-full rounded-full", project.sla_status === 'danger' ? 'bg-red-500' : 'bg-indigo-500')} style={{ width: `${project.progress}%` }} /></div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>{project.completed_tasks}/{project.task_count} milestones completed</span></div>
                    </div>
                  </section>
                )}
                {project.status === 'Client Review' && (
                     <section>
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Status</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-2 rounded-md"><Clock className="w-4 h-4" /> In review for {project.time_in_stage}</div>
                     </section>
                )}
                
                {details?.timeline && details.timeline.length > 0 && (
                    <section>
                        <div className="flex justify-between items-center mb-3">
                             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Intelligent Timeline</h3>
                             <button className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"><CalendarPlus className="w-3.5 h-3.5" /> Sync with Google Calendar</button>
                        </div>
                        <div className="text-xs text-slate-600 bg-slate-100 p-3 rounded-lg border border-slate-200 mb-4">This schedule was auto-generated by AI to break work into manageable milestones and includes suggested buffer time.</div>
                         <div className="relative pl-5">
                            <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-200" />
                            {details.timeline.map((milestone: Milestone) => {
                                const isOverdue = !milestone.completed && isPast(milestone.dueDate);
                                let Icon = Circle;
                                let iconColor = "text-indigo-500";
                                let lineStyle = "border-slate-300";

                                if (milestone.completed) {
                                    Icon = CheckCircle2;
                                    iconColor = "text-emerald-500";
                                    lineStyle = "border-emerald-300";
                                } else if (isOverdue) {
                                    Icon = AlertCircle;
                                    iconColor = "text-red-500";
                                    lineStyle = "border-red-300";
                                } else if (milestone.isBuffer) {
                                    Icon = Coffee;
                                    iconColor = "text-amber-500";
                                    lineStyle = "border-amber-300 border-dashed";
                                }

                                return (
                                    <div key={milestone.id} className="relative flex items-start gap-4 pb-6">
                                        <div className="absolute top-2 -left-[22px] z-10">
                                             <Icon className={cn("w-6 h-6 bg-white", iconColor)} />
                                        </div>
                                        <div className={cn("w-full pl-2", milestone.completed && "text-slate-400")}>
                                            <p className={cn("font-semibold text-sm", milestone.completed ? "line-through" : "text-slate-800")}>{milestone.title}</p>
                                            <p className="text-xs">{milestone.isBuffer ? 'Suggested Buffer' : 'Due'}: {format(milestone.dueDate, 'MMM d, h:mm a')}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}
               
                {details?.chat_snippet && (
                    <section>
                         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Latest Message</h3>
                         <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                             <div className="flex items-center gap-2 mb-2">
                                <img src={details.chat_snippet.avatar} alt={details.chat_snippet.from} className="w-6 h-6 rounded-full" />
                                <span className="text-sm font-bold text-slate-800">{details.chat_snippet.from}</span>
                                <span className="text-xs text-slate-400 ml-auto">{details.chat_snippet.time}</span>
                             </div>
                             <p className="text-sm text-slate-600 italic">"{details.chat_snippet.text}"</p>
                         </div>
                    </section>
                )}

                 {details?.assets_linked > 0 && (
                    <section>
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Assets</h3>
                        <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 group transition-colors">
                            <div className="flex items-center gap-3">
                                <FolderOpen className="w-5 h-5 text-indigo-500" />
                                <span className="text-sm font-medium text-slate-800 group-hover:text-indigo-600">Project Asset Folder</span>
                            </div>
                            <span className="text-sm bg-slate-200 group-hover:bg-indigo-100 text-slate-600 group-hover:text-indigo-700 font-semibold px-2 py-0.5 rounded-full">{details.assets_linked} files</span>
                        </button>
                    </section>
                 )}
            </div>

            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
                <button className="flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all active:scale-[0.98]">
                    <action.icon className="w-5 h-5" /> {action.text}
                </button>
                <button className="flex items-center justify-center gap-2 w-full py-2.5 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors">
                    <MessageSquare className="w-4 h-4" /> Chat with PM
                </button>
            </div>
        </div>
    );
};

interface ProjectsViewProps {
  view?: 'all' | 'review';
  selectedProjectId: number | null;
  setSelectedProjectId: (id: number | null) => void;
}

const ProjectsView: React.FC<ProjectsViewProps> & { RightRail: React.FC<{ selectedProjectId: number | null }> } = ({ view = 'all', selectedProjectId, setSelectedProjectId }) => {
  const allColumns = [
    { id: 'todo', title: 'To Do', items: ACTIVE_PROJECTS.todo },
    { id: 'in_progress', title: 'In Progress', items: ACTIVE_PROJECTS.in_progress },
    { id: 'review', title: 'Waiting for Review', items: ACTIVE_PROJECTS.review }
  ];

  const columns = view === 'review'
    ? allColumns.filter(c => c.id === 'review')
    : allColumns;

  return (
    <div className="h-full overflow-x-auto bg-slate-100 p-6 flex gap-6">
      {columns.map(column => (
        <div key={column.id} className="w-80 flex-shrink-0 flex flex-col h-full">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">{column.title}<span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full text-xs">{column.items.length}</span></h3>
            <MoreHorizontal className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-600" />
          </div>
          <div className="flex-1 overflow-y-auto space-y-3">
            {column.items.map((project: Project) => (
              <div key={project.id} onClick={() => setSelectedProjectId(project.id)} className={cn("bg-white p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition-all", selectedProjectId === project.id ? "border-indigo-600 shadow-md" : "border-white hover:border-indigo-100")}>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{project.client}</span>
                  {project.sla_status && <span className={cn("text-xs font-mono font-semibold px-1.5 py-0.5 rounded", project.sla_status === 'danger' ? "bg-red-100 text-red-700" : project.sla_status === 'warning' ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>{project.time_left}</span>}
                </div>
                <h4 className="font-semibold text-slate-900 mb-4">{project.title}</h4>
                {project.progress !== undefined && (
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"><div className={cn("h-full rounded-full", project.sla_status === 'danger' ? 'bg-red-500' : 'bg-indigo-500')} style={{ width: `${project.progress}%` }} /></div>
                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>{project.completed_tasks}/{project.task_count} milestones</span></div>
                  </div>
                )}
                {column.id === 'review' && <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1.5 rounded-md"><Clock className="w-3.5 h-3.5" /> In review for {project.time_in_stage}</div>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

ProjectsView.RightRail = ProjectsRightRail;

export default ProjectsView;