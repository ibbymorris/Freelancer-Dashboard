
import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../../lib/utils';

interface SlaBadgeProps {
  hours?: number;
  urgent?: boolean;
  dueDate?: Date;
}

const formatCountdownText = (totalSeconds: number): string => {
    if (totalSeconds <= 0) {
      return 'Overdue';
    }
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `Due in ${hours}h ${minutes.toString().padStart(2, '0')}m`;
    }
    if (minutes > 0) {
      return `Due in ${minutes}m ${seconds.toString().padStart(2, '0')}s`;
    }
    return `Due in ${seconds}s`;
};

const SlaBadge: React.FC<SlaBadgeProps> = ({ hours, urgent, dueDate }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    if (!dueDate) return;

    const timerId = setInterval(() => {
        const newNow = new Date();
        if (newNow < dueDate) {
            setNow(newNow);
        } else {
            setNow(dueDate);
            clearInterval(timerId);
        }
    }, 1000);

    return () => clearInterval(timerId);
  }, [dueDate]);

  if (!dueDate) {
    // Fallback logic from original component
    let colorClass = 'bg-emerald-100 text-emerald-700 border-emerald-200';
    let icon = Clock;

    if (urgent || (hours && hours <= 6)) {
      colorClass = 'bg-red-100 text-red-700 border-red-200 animate-pulse';
      icon = AlertCircle;
    } else if (hours && hours <= 12) {
      colorClass = 'bg-amber-100 text-amber-700 border-amber-200';
    }
    const Icon = icon;

    return (
      <div className={cn("flex items-center gap-1.5 px-2 py-1 rounded-full border text-xs font-semibold", colorClass)}>
        <Icon className="w-3.5 h-3.5" />
        <span>{hours}h SLA</span>
      </div>
    );
  }

  const secondsRemaining = Math.round((dueDate.getTime() - now.getTime()) / 1000);
  
  const isCountdownActive = secondsRemaining > 0 && secondsRemaining < 6 * 60 * 60;
  const isUrgentCondition = urgent || isCountdownActive;

  let colorClass = 'bg-emerald-100 text-emerald-700 border-emerald-200';
  let icon = Clock;
  let content: React.ReactNode;

  if (secondsRemaining <= 0) {
    colorClass = 'bg-red-100 text-red-700 border-red-200';
    icon = AlertCircle;
    content = <span>Overdue</span>;
  } else if (isUrgentCondition) {
    colorClass = 'bg-red-100 text-red-700 border-red-200 animate-pulse';
    icon = AlertCircle;
    content = <span>{formatCountdownText(secondsRemaining)}</span>;
  } else {
    const hoursLeft = Math.ceil(secondsRemaining / 3600);
    if (hoursLeft <= 12) {
      colorClass = 'bg-amber-100 text-amber-700 border-amber-200';
    }
    content = <span>Due {format(dueDate, 'HH:mm')} ({hours}h)</span>;
  }
  
  const Icon = icon;

  return (
    <div className={cn("flex items-center gap-1.5 px-2 py-1 rounded-full border text-xs font-semibold", colorClass)}>
      <Icon className="w-3.5 h-3.5" />
      {content}
    </div>
  );
};

export default SlaBadge;
