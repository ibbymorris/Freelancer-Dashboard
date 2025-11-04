import React, { useState } from 'react';
import { User, Bell, Palette, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SettingsCardProps {
    icon: React.ElementType;
    title: string;
    description: string;
    children: React.ReactNode;
}

const SettingsCard: React.FC<SettingsCardProps> = ({ icon: Icon, title, description, children }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
            <div className="flex items-center gap-3 mb-2">
                <Icon className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
            </div>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
        <div className="flex-1 space-y-4">
            {children}
        </div>
    </div>
);

interface ToggleProps {
    label: string;
    enabled: boolean;
    onChange: (enabled: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleProps> = ({ label, enabled, onChange }) => (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <button onClick={() => onChange(!enabled)} className={cn("relative inline-flex items-center h-6 rounded-full w-11 transition-colors", enabled ? "bg-indigo-600" : "bg-slate-300")}>
            <span className={cn("inline-block w-4 h-4 transform bg-white rounded-full transition-transform", enabled ? "translate-x-6" : "translate-x-1")} />
        </button>
    </div>
);


const SettingsView: React.FC = () => {
    const [name, setName] = useState('Alex D.');
    const [title, setTitle] = useState('Senior Motion Designer');
    const [email, setEmail] = useState('alex.d@velocity.os');
    const [notifications, setNotifications] = useState({
        jobs: true,
        messages: true,
        deadlines: false,
        feedback: true,
    });
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const handleNotificationChange = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="h-full overflow-y-auto bg-slate-50 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
                    <p className="text-slate-500">Manage your profile, notifications, and preferences.</p>
                </div>

                <SettingsCard
                    icon={User}
                    title="Profile Information"
                    description="Update your personal details and professional title."
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
                            <input type="text" id="fullName" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
                            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="profTitle" className="block text-sm font-medium text-slate-600 mb-1">Professional Title</label>
                        <input type="text" id="profTitle" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500" />
                    </div>
                    <div className="flex justify-end">
                        <button className="px-4 py-2 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-indigo-700">Save Profile</button>
                    </div>
                </SettingsCard>

                <SettingsCard
                    icon={Bell}
                    title="Notifications"
                    description="Choose how you want to be notified about important events."
                >
                    <ToggleSwitch label="New Job Opportunities" enabled={notifications.jobs} onChange={() => handleNotificationChange('jobs')} />
                    <ToggleSwitch label="Message from PM/Client" enabled={notifications.messages} onChange={() => handleNotificationChange('messages')} />
                    <ToggleSwitch label="Project Deadline Reminders" enabled={notifications.deadlines} onChange={() => handleNotificationChange('deadlines')} />
                    <ToggleSwitch label="Asset & Feedback Updates" enabled={notifications.feedback} onChange={() => handleNotificationChange('feedback')} />
                </SettingsCard>

                <SettingsCard
                    icon={Palette}
                    title="Appearance & Skills"
                    description="Customize the look of the app and set your primary skill."
                >
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Theme</label>
                        <div className="flex gap-2">
                           <button onClick={() => setTheme('light')} className={cn("flex-1 py-2 text-sm font-semibold rounded-lg border-2", theme === 'light' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-300 text-slate-600')}>Light</button>
                           <button onClick={() => setTheme('dark')} className={cn("flex-1 py-2 text-sm font-semibold rounded-lg border-2", theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-600')}>Dark</button>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="primarySkill" className="block text-sm font-medium text-slate-700 mb-2">Primary Skill</label>
                         <select id="primarySkill" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500">
                             <option>Motion</option>
                             <option>Web Design</option>
                             <option>Presentation</option>
                             <option>Static Social</option>
                             <option>UI Design</option>
                         </select>
                    </div>
                </SettingsCard>
                
                <div className="flex justify-end pt-4">
                     <button className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-red-200 text-red-600 font-semibold text-sm rounded-lg hover:bg-red-50 hover:border-red-400 transition-colors">
                        <LogOut className="w-4 h-4" /> Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsView;
