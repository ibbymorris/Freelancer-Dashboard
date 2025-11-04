
import React from 'react';
import { Filter, Zap, ArrowRight, Clock, X, FileText, Paperclip, ExternalLink, Download, FolderOpen } from 'lucide-react';
import { INBOX_JOBS } from '../../data/mockData';
import SlaBadge from '../ui/SlaBadge';
import { cn } from '../../lib/utils';

interface InboxViewProps {
  selectedJobId: number | null;
  setSelectedJobId: (id: number | null) => void;
}

const InboxRightRail: React.FC<{ selectedJobId: number | null }> = ({ selectedJobId }) => {
  const selectedJob = INBOX_JOBS.find(j => j.id === selectedJobId);

  if (!selectedJob) {
    return (
        <div className="h-full flex items-center justify-center p-6 text-center bg-white">
            <div className="text-slate-400 space-y-4">
                <Zap className="w-12 h-12 mx-auto opacity-50" />
                <p>Select a job to see the details.</p>
            </div>
        </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Job #{selectedJob.id}</span>
          {selectedJob.fit === 'Top Match' && <span className="flex items-center gap-1 text-xs font-medium text-emerald-700"><Zap className="w-3.5 h-3.5 fill-current" /> Matches your profile</span>}
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-6 leading-tight">{selectedJob.title}</h2>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="col-span-2 flex items-center justify-center gap-2 w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all active:scale-[0.98]">Accept Job <ArrowRight className="w-5 h-5" /></button>
          <button className="flex items-center justify-center gap-2 py-2.5 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 font-medium rounded-lg transition-colors"><Clock className="w-4 h-4" /> Snooze</button>
          <button className="flex items-center justify-center gap-2 py-2.5 bg-white border-2 border-slate-200 hover:border-red-200 text-slate-700 hover:text-red-600 font-medium rounded-lg transition-colors"><X className="w-4 h-4" /> Decline</button>
        </div>
        <p className="text-xs text-center text-slate-500">Accepting starts the {selectedJob.sla_hours}h timer immediately.</p>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-slate-400" /> The Brief</h3>
          <p className="text-slate-700 leading-relaxed">{selectedJob.brief_summary}</p>
          <div className="mt-4 p-3 bg-indigo-50 text-indigo-900 text-sm rounded-lg border border-indigo-100"><strong>Why you matched:</strong> {selectedJob.fit_reason}</div>
        </section>
        <section>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2"><Paperclip className="w-4 h-4 text-slate-400" /> Assets & Guidelines</h3>
          <div className="space-y-2">
            {[ { name: 'Brand_Guidelines_2024.pdf', size: '2.4 MB', type: 'pdf', icon: FileText, color: 'bg-red-100 text-red-500' }, { name: 'Raw Asset Folder', size: `${selectedJob.assets} files • 145 MB`, type: 'folder', icon: FolderOpen, color: 'bg-blue-100 text-blue-500' } ].map((f,i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-indigo-300 cursor-pointer transition-colors group">
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", f.color)}><f.icon className="w-5 h-5" /></div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-indigo-600">{f.name}</p>
                    <p className="text-xs text-slate-500">{f.size}</p>
                  </div>
                </div>
                {f.type === 'folder' ? <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" /> : <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const InboxView: React.FC<InboxViewProps> & { RightRail: React.FC<{ selectedJobId: number | null }> } = ({ selectedJobId, setSelectedJobId }) => {
  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-900">New Opportunities</h2>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Filter className="w-4 h-4" />
          <span>Sort:</span>
          <select className="bg-white border border-slate-300 rounded-md px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Best Match</option><option>Highest Payout</option><option>Urgency (SLA)</option>
          </select>
        </div>
      </div>
      <div className="space-y-3">
        {INBOX_JOBS.map(job => (
          <div key={job.id} onClick={() => setSelectedJobId(job.id)} className={cn("group relative p-4 bg-white rounded-xl border-2 transition-all cursor-pointer hover:shadow-md", selectedJobId === job.id ? "border-indigo-600 shadow-md" : "border-transparent hover:border-indigo-100")}>
            {job.fit === 'Top Match' && <div className="absolute -top-2.5 -right-2.5"><span className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full shadow-sm"><Zap className="w-3 h-3 fill-current" /> TOP MATCH</span></div>}
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1"><h3 className="font-bold text-slate-900">{job.client}</h3><span className="text-slate-400">•</span><span className="text-sm font-medium text-slate-500">{job.brand}</span></div>
                <p className="text-lg font-semibold text-slate-800 leading-tight">{job.title}</p>
              </div>
              <div className="text-right"><p className="text-lg font-bold text-slate-900">${job.payout}</p><p className="text-xs font-medium text-slate-500">{job.credits} Credits</p></div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <SlaBadge hours={job.sla_hours} urgent={job.urgent} dueDate={job.sla_due} />
              <div className="flex items-center gap-1.5">{job.skills.map(skill => (<span key={skill} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">{skill}</span>))}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

InboxView.RightRail = InboxRightRail;

export default InboxView;
