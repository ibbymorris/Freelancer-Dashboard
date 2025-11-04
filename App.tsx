import React, { useState } from 'react';
import { cn } from './lib/utils';
import { ViewTab } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InboxView from './components/views/InboxView';
import ProjectsView from './components/views/ProjectsView';
import MessagesView from './components/views/MessagesView';
import AssetsView from './components/views/AssetsView';
import CalendarView from './components/views/CalendarView';
import QualityView from './components/views/QualityView';
import EarningsView from './components/views/EarningsView';
import SettingsView from './components/views/SettingsView';
import { INBOX_JOBS } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('projects');
  
  // State for InboxView
  const [selectedJobId, setSelectedJobId] = useState<number | null>(INBOX_JOBS[0]?.id || null);
  // State for ProjectsView
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(202);

  const handleSetTab = (tab: ViewTab) => {
    if (tab !== 'projects' && tab !== 'review' && selectedProjectId !== null) {
      setSelectedProjectId(null);
    }
    setActiveTab(tab);
  };

  const isFullWidthView = ['messages', 'assets', 'calendar', 'earnings', 'quality', 'settings'].includes(activeTab);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'inbox':
        return <InboxView selectedJobId={selectedJobId} setSelectedJobId={setSelectedJobId} />;
      case 'projects':
        return <ProjectsView selectedProjectId={selectedProjectId} setSelectedProjectId={setSelectedProjectId} />;
      case 'review':
        return <ProjectsView view="review" selectedProjectId={selectedProjectId} setSelectedProjectId={setSelectedProjectId} />;
      case 'messages':
        return <MessagesView />;
      case 'assets':
        return <AssetsView />;
      case 'calendar':
        return <CalendarView />;
      case 'quality':
        return <QualityView />;
      case 'earnings':
        return <EarningsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <InboxView selectedJobId={selectedJobId} setSelectedJobId={setSelectedJobId} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 font-sans text-base overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={handleSetTab} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-hidden flex">
            <div className={cn("flex-1 h-full overflow-hidden", !isFullWidthView ? 'border-r border-slate-200' : '')}>
                {renderActiveView()}
            </div>
            {!isFullWidthView && (
              <aside className="w-[400px] flex-shrink-0 h-full overflow-hidden shadow-[-1px_0_15px_0_rgba(0,0,0,0.05)] z-10">
                {activeTab === 'inbox' && <InboxView.RightRail selectedJobId={selectedJobId} />}
                {(activeTab === 'projects' || activeTab === 'review') && <ProjectsView.RightRail selectedProjectId={selectedProjectId} />}
              </aside>
            )}
        </main>
      </div>
    </div>
  );
}
