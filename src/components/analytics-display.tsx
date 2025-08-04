
'use client';

import { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart, Clock, Coffee } from 'lucide-react';
import { type TimetableData, type TimetableEntry } from '@/lib/types';
import {
  calculateTodaysTotalHours,
  getTodaysWorkload,
  calculateTodaysBreakTime,
} from '@/lib/analytics';

interface AnalyticsDisplayProps {
  todaysSchedule: TimetableEntry[];
  fullTimetable: TimetableData;
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  className?: string;
}) => (
  <div className={`flex flex-col items-center text-center p-2 ${className}`}>
    <Icon className="w-6 h-6 text-primary mb-2" />
    <p className="text-sm font-semibold text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

export function AnalyticsDisplay({ todaysSchedule, fullTimetable }: AnalyticsDisplayProps) {
  const analytics = useMemo(() => {
    if (!todaysSchedule || !fullTimetable) return null;

    const totalHours = calculateTodaysTotalHours(todaysSchedule);
    const workload = getTodaysWorkload(todaysSchedule, fullTimetable);
    const breakTime = calculateTodaysBreakTime(todaysSchedule);

    return { totalHours, workload, breakTime };
  }, [todaysSchedule, fullTimetable]);

  if (!analytics) return null;

  return (
    <Card className="w-full max-w-2xl mt-6 glassmorphism">
      <CardContent className="p-3">
        <div className="grid grid-cols-3 divide-x divide-white/10">
          <StatCard
            icon={BarChart}
            label="Today's Workload"
            value={analytics.workload}
          />
          <StatCard
            icon={Clock}
            label="Class Hours Today"
            value={`${analytics.totalHours}h`}
          />
          <StatCard
            icon={Coffee}
            label="Break Time Today"
            value={analytics.breakTime}
          />
        </div>
      </CardContent>
    </Card>
  );
}
