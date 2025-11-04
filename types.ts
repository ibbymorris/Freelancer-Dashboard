// Fix: Import React to resolve 'Cannot find namespace 'React'' error.
import React from 'react';
import { LucideIcon } from 'lucide-react';

export type ViewTab = 'inbox' | 'projects' | 'review' | 'messages' | 'assets' | 'calendar' | 'earnings' | 'quality' | 'settings';
export type UserStatus = 'online' | 'focus' | 'offline';

export interface StatusConfig {
  label: string;
  color: string;
  icon: React.ElementType;
}

export interface InboxJob {
  id: number;
  client: string;
  brand: string;
  title: string;
  type: string;
  sla_hours: number;
  sla_due: Date;
  payout: number;
  credits: number;
  fit: 'Top Match' | 'Good Match' | 'Stretch';
  fit_reason: string;
  skills: string[];
  brief_summary: string;
  assets: number;
  urgent: boolean;
}

export interface Project {
    id: number;
    client: string;
    title: string;
    sla_status?: 'safe' | 'warning' | 'danger';
    time_left?: string;
    progress?: number;
    task_count?: number;
    completed_tasks?: number;
    status?: string;
    time_in_stage?: string;
    revisions?: number;
}

export interface Milestone {
  id: number;
  title: string;
  dueDate: Date;
  completed: boolean;
  isBuffer?: boolean;
}

export interface ProjectDetailsData {
    timeline: Milestone[];
    chat_snippet: {
        from: string;
        text: string;
        time: string;
        avatar: string;
    };
    assets_linked: number;
}


export interface Message {
    id: number;
    from: string;
    avatar: string;
    initial?: string;
    status: UserStatus | string;
    unread: number;
    time: string;
    preview: string;
    thread: ThreadItem[];
}

export interface ThreadItem {
    id: number;
    sender: 'me' | 'them';
    text: string;
    time: string;
}

export interface AssetFolder {
    id: number;
    name: string;
    items: number;
    updated: string;
    color: string;
}

export interface RecentAsset {
    id: number;
    name: string;
    type: 'figma' | 'pdf' | 'image' | 'doc';
    size: string;
    updated: string;
}

export interface CalendarEvent {
    id: number;
    title: string;
    type: 'deadline' | 'focus' | 'meeting' | 'milestone';
    start: Date;
    duration: number; // in minutes
    color: string;
}

export interface Notification {
  id: number;
  text: string;
  time: string;
  read: boolean;
  link: string;
}