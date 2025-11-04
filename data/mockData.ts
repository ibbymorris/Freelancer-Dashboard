import { addHours, addDays, startOfToday, endOfDay, set, differenceInHours } from 'date-fns';
import { Zap, PauseCircle, X } from 'lucide-react';
import { UserStatus, StatusConfig, InboxJob, Project, Message, AssetFolder, RecentAsset, CalendarEvent, Notification, ProjectDetailsData } from '../types';

export const STATUS_CONFIG: Record<UserStatus, StatusConfig> = {
  online: { label: 'Available for work', color: 'bg-emerald-500', icon: Zap },
  focus: { label: 'Deep Focus (Snoozed)', color: 'bg-purple-500', icon: PauseCircle },
  offline: { label: 'Offline', color: 'bg-slate-400', icon: X },
};

export const NOTIFICATIONS: Notification[] = [
  { id: 1, text: '<strong>Sarah (PM)</strong> sent you a message about <strong>NeoBank Icons</strong>.', time: '5m ago', read: false, link: '#' },
  { id: 5, text: '<strong>Reminder:</strong> "Icon Set V2" for <strong>NeoBank Icons</strong> is due in 8 hours.', time: '10m ago', read: false, link: '#' },
  { id: 2, text: 'Your V1 for <strong>Acme Corp Landing Page</strong> has been approved!', time: '1h ago', read: false, link: '#' },
  { id: 3, text: 'A new job matching your <strong>Motion</strong> skills is available.', time: '3h ago', read: true, link: '#' },
  { id: 4, text: 'Your payout of <strong>$1,250.00</strong> has been processed.', time: '1d ago', read: true, link: '#' },
];

const EOD = endOfDay(new Date());
// Ensure SLA is at least 1 hour, even if it's almost midnight.
const hoursTillEOD = Math.max(1, differenceInHours(EOD, new Date()));

export const INBOX_JOBS: InboxJob[] = [
  {
    id: 101, client: 'Superspark Tech', brand: 'NeoBank', title: 'Q4 Performance Marketing Assets', type: 'Social Media',
    sla_hours: 48, sla_due: set(addDays(new Date(), 2), { hours: 17, minutes: 0, seconds: 0 }), payout: 450, credits: 4.5,
    fit: 'Top Match', fit_reason: 'Matches your Motion skills & previous work for NeoBank',
    skills: ['Motion', 'Static Social'],
    brief_summary: 'Need 5 animated HTML5 banners and 3 static posts for the Q4 savings campaign. Brand guidelines attached. Standard 2-day turnaround.',
    assets: 4, urgent: false
  },
  {
    id: 102, client: 'Global Beverage Co', brand: 'Fizz', title: 'Website Hero Refresh', type: 'Web Design',
    sla_hours: 72, sla_due: set(addDays(new Date(), 3), { hours: 17, minutes: 0, seconds: 0 }), payout: 800, credits: 8,
    fit: 'Good Match', fit_reason: 'High rating on previous web projects',
    skills: ['Figma', 'UI Design'],
    brief_summary: 'Refresh the main hero section of fizz.com with new campaign imagery. Responsive mockups required for Desktop, Tablet, Mobile. Due EOW.',
    assets: 12, urgent: false
  },
  {
    id: 103, client: 'Alpha Logistics', brand: 'Alpha', title: 'Investor Pitch Deck Polish', type: 'Presentation',
    sla_hours: hoursTillEOD, sla_due: EOD, payout: 300, credits: 3,
    fit: 'Stretch', fit_reason: 'Very tight EOD deadline, requires advanced PowerPoint skills',
    skills: ['PowerPoint', 'Data Viz'],
    brief_summary: 'Urgent polish needed for 25-slide deck. Focus on consistency, typography, and cleaning up 3 complex charts. Must be delivered by End of Day.',
    assets: 1, urgent: true,
  },
];

export const ACTIVE_PROJECTS: { todo: Project[], in_progress: Project[], review: Project[] } = {
  todo: [{ id: 201, client: 'Nexus', title: 'Email Newsletter Templates', sla_status: 'warning', time_left: '3h 20m', progress: 0, task_count: 4, completed_tasks: 0 }],
  in_progress: [
    { id: 202, client: 'NeoBank', title: 'App Onboarding Flow Icons', sla_status: 'safe', time_left: '18h 15m', progress: 42, task_count: 7, completed_tasks: 3 },
    { id: 203, client: 'Fizz', title: 'OOH Billboard Resizes', sla_status: 'danger', time_left: '1h 05m', progress: 80, task_count: 5, completed_tasks: 4 }
  ],
  review: [{ id: 204, client: 'Acme Corp', title: 'Landing Page V1', status: 'Client Review', time_in_stage: '4h', revisions: 0 }]
};

export const PROJECT_DETAILS: Record<number, ProjectDetailsData> = {
    201: { // Nexus Email Newsletter Templates
        timeline: [
            { id: 1, title: 'Initial Design Concepts', dueDate: addHours(new Date(), 1), completed: false },
            { id: 2, title: 'Develop Welcome Email Template', dueDate: addHours(new Date(), 2), completed: false },
            { id: 3, title: 'Develop Promo & Receipt Templates', dueDate: addHours(new Date(), 3), completed: false },
            { id: 4, title: 'Final Review & Submission', dueDate: addHours(new Date(), 3.33), completed: false },
        ],
        chat_snippet: {
            from: 'Mark (PM)',
            avatar: 'https://i.pravatar.cc/150?u=mark',
            text: "Hey, looking forward to seeing what you come up with for these templates. The brand guide should have everything you need.",
            time: '8h ago'
        },
        assets_linked: 2
    },
    202: { // NeoBank App Onboarding Flow Icons
        timeline: [
            { id: 1, title: 'Research & Sketching (Batch 1)', dueDate: addHours(new Date(), -24), completed: true },
            { id: 2, title: 'Icon Set V1 (5 icons)', dueDate: addHours(new Date(), -10), completed: true },
            { id: 3, title: 'Internal Review & Feedback', dueDate: addHours(new Date(), -4), completed: true },
            { id: 4, title: 'Icon Set V2 (Remaining 5 icons)', dueDate: addHours(new Date(), 8), completed: false },
            { id: 5, title: 'AI-Suggested Buffer Time', dueDate: addHours(new Date(), 10), completed: false, isBuffer: true },
            { id: 6, title: 'Final Polish & SVG Export', dueDate: addHours(new Date(), 16), completed: false },
            { id: 7, title: 'Final Submission', dueDate: addHours(new Date(), 18), completed: false },
        ],
        chat_snippet: {
            from: 'Sarah (PM)',
            avatar: 'https://i.pravatar.cc/150?u=sarah',
            text: "Hey Alex, the first batch of icons looks great. The client is super happy. Just waiting on the last few and we should be good to go!",
            time: '1h ago'
        },
        assets_linked: 5
    },
    203: { // Fizz OOH Billboard Resizes
        timeline: [
            { id: 1, title: 'Resize to 1920x1080', dueDate: addHours(new Date(), -3), completed: true },
            { id: 2, title: 'Resize to 1200x628', dueDate: addHours(new Date(), -2), completed: true },
            { id: 3, title: 'Resize to 300x250', dueDate: addHours(new Date(), -1), completed: true },
            { id: 4, title: 'Resize to 728x90', dueDate: addHours(new Date(), -0.5), completed: true },
            { id: 5, title: 'Package for print vendor', dueDate: addHours(new Date(), 1), completed: false },
        ],
        chat_snippet: {
            from: 'Jason (CD)',
            avatar: 'https://i.pravatar.cc/150?u=jason',
            text: "This is super urgent, client needs these ASAP for a media buy. Let me know if you hit any roadblocks.",
            time: '30m ago'
        },
        assets_linked: 8
    },
    204: { // Acme Corp Landing Page V1
        timeline: [
            { id: 1, title: 'Design Submitted', dueDate: addHours(new Date(), -4), completed: true },
            { id: 2, title: 'Client Review Period', dueDate: addHours(new Date(), 4), completed: false },
            { id: 3, title: 'Feedback Implementation', dueDate: addHours(new Date(), 8), completed: false },
        ],
        chat_snippet: {
            from: 'Sarah (PM)',
            avatar: 'https://i.pravatar.cc/150?u=sarah',
            text: "Client is reviewing now, they said they'd have feedback by EOD. Looking good from my side!",
            time: '4h ago'
        },
        assets_linked: 3
    }
};


export const EARNINGS_DATA = [
  { name: 'Mon', value: 240 }, { name: 'Tue', value: 1398 }, { name: 'Wed', value: 980 }, { name: 'Thu', value: 3908 }, { name: 'Fri', value: 4800 }, { name: 'Sat', value: 3800 }, { name: 'Sun', value: 4300 },
];

export const SKILL_RADAR_DATA = [
  { subject: 'Speed', A: 120, fullMark: 150 }, { subject: 'Communication', A: 98, fullMark: 150 }, { subject: 'Brief Adherence', A: 86, fullMark: 150 },
  { subject: 'Creativity', A: 99, fullMark: 150 }, { subject: 'Technical', A: 85, fullMark: 150 }, { subject: 'Reliability', A: 65, fullMark: 150 },
];

export const SCORE_HISTORY = [
  { id: 1, project: 'NeoBank Socials', score: 5.0, comment: 'Incredible speed, exactly on brand.', date: '2 days ago' },
  { id: 2, project: 'Fizz Web Refresh', score: 4.8, comment: 'Great work, just one minor revision needed on mobile view.', date: '1 week ago' },
  { id: 3, project: 'Alpha Deck', score: 4.5, comment: 'Solid work under pressure.', date: '2 weeks ago' },
];

export const MESSAGES: Message[] = [
  {
    id: 1, from: 'Sarah (PM)', avatar: 'https://i.pravatar.cc/150?u=sarah', status: 'online', unread: 2, time: '10m',
    preview: 'Client loves the first draft! Can we just tweak the color on frame 3?',
    thread: [
      { id: 1, sender: 'me', text: 'Just uploaded V1 of the NeoBank assets. Let me know when you have eyes on them.', time: '10:30 AM' },
      { id: 2, sender: 'them', text: 'Wow, that was fast! Taking a look now.', time: '10:35 AM' },
      { id: 3, sender: 'them', text: 'Client loves the first draft! Can we just tweak the color on frame 3 to match their secondary palette hex #FF5A5F? Then it is good to go.', time: '10:45 AM' }
    ]
  },
  {
    id: 2, from: 'Support Team', avatar: '', initial: 'S', status: 'offline', unread: 0, time: '1d',
    preview: 'Your payout for period ending Oct 15 has been processed.',
    thread: [{ id: 1, sender: 'them', text: 'Your payout for period ending Oct 15 has been processed. It should arrive in your account within 2-3 business days.', time: 'Yesterday' }]
  },
  {
    id: 3, from: 'Jason (Creative Director)', avatar: 'https://i.pravatar.cc/150?u=jason', status: 'focus', unread: 0, time: '3d',
    preview: 'Re: Fizz Guidelines - updated version',
    thread: []
  }
];

export const ASSETS: { folders: AssetFolder[], recents: RecentAsset[] } = {
    folders: [
        { id: 1, name: 'NeoBank Brand Kit', items: 24, updated: '2 days ago', color: 'bg-blue-500' },
        { id: 2, name: 'Fizz Global Assets', items: 156, updated: '1 week ago', color: 'bg-red-500' },
        { id: 3, name: 'My Templates', items: 12, updated: '1 month ago', color: 'bg-indigo-500' },
        { id: 4, name: 'Stock Photography', items: 4500, updated: 'Yesterday', color: 'bg-emerald-500' },
    ],
    recents: [
        { id: 1, name: 'Q4_Social_Frame_1_v2.fig', type: 'figma', size: '4.5 MB', updated: '10m ago' },
        { id: 2, name: 'NeoBank_Guidelines_2024.pdf', type: 'pdf', size: '12.1 MB', updated: '2h ago' },
        { id: 3, name: 'Fizz_Hero_Banner_Desktop.jpg', type: 'image', size: '1.2 MB', updated: '5h ago' },
        { id: 4, name: 'Campaign_Brief_Draft.docx', type: 'doc', size: '45 KB', updated: 'Yesterday' },
    ]
};

export const CALENDAR_EVENTS: CalendarEvent[] = [
    { id: 1, title: 'NeoBank V1 Deadline', type: 'deadline', start: addHours(startOfToday(), 14), duration: 0, color: 'bg-red-500' },
    { id: 2, title: 'Deep Focus Block', type: 'focus', start: addHours(startOfToday(), 9), duration: 180, color: 'bg-purple-500' },
    { id: 3, title: 'Sync with Sarah (PM)', type: 'meeting', start: addHours(startOfToday(), 13), duration: 30, color: 'bg-indigo-500' },
    { id: 4, title: 'Fizz Website Draft Due', type: 'deadline', start: addDays(addHours(startOfToday(), 10), 1), duration: 0, color: 'bg-amber-500' },
];