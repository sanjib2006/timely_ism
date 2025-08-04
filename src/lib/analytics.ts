
import type { TimetableData, TimetableEntry } from './types';

const getDistinctClasses = (daySchedule: TimetableEntry[]): TimetableEntry[] => {
  if (!daySchedule) return [];
  const seen = new Set<string>();
  return daySchedule.filter(entry => {
    if (entry.course === '—' || !entry.courseDetails) return false;
    const identifier = `${entry.time}-${entry.course}`;
    if (seen.has(identifier)) {
      return false;
    } else {
      seen.add(identifier);
      return true;
    }
  });
};

const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const formatMinutes = (totalMinutes: number): string => {
    if (totalMinutes <= 0) return "0m";
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    let result = '';
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0) result += `${minutes}m`;
    
    return result.trim();
}

export const calculateTodaysTotalHours = (todaysSchedule: TimetableEntry[]): number => {
  let totalHours = 0;
  const distinctClasses = getDistinctClasses(todaysSchedule);
  distinctClasses.forEach(entry => {
    totalHours += entry.courseDetails?.duration || 1;
  });
  return totalHours;
};

export const getTodaysWorkload = (todaysSchedule: TimetableEntry[], fullTimetable: TimetableData): string => {
  const todaysClassCount = getDistinctClasses(todaysSchedule).length;

  if (todaysClassCount === 0) return 'No Classes';

  let maxClasses = 0;
  Object.values(fullTimetable).forEach(daySchedule => {
    const classCount = getDistinctClasses(daySchedule).length;
    if (classCount > maxClasses) {
      maxClasses = classCount;
    }
  });
  
  if (todaysClassCount === maxClasses) return 'Busiest Day';
  if (todaysClassCount >= maxClasses * 0.7) return 'Productive';
  if (todaysClassCount <= maxClasses * 0.4) return 'Light Day';
  
  return 'Medium';
};

export const calculateTodaysBreakTime = (todaysSchedule: TimetableEntry[]): string => {
  let totalFreeMinutes = 0;
  
  const distinctClasses = getDistinctClasses(todaysSchedule).sort(
    (a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)
  );
  
  if (distinctClasses.length < 2) return 'N/A';

  for (let i = 0; i < distinctClasses.length - 1; i++) {
    const currentClass = distinctClasses[i];
    const nextClass = distinctClasses[i + 1];

    const currentClassEnd =
      timeToMinutes(currentClass.time) + (currentClass.courseDetails?.duration || 1) * 60;
    const nextClassStart = timeToMinutes(nextClass.time);

    if (nextClassStart > currentClassEnd) {
      totalFreeMinutes += nextClassStart - currentClassEnd;
    }
  }

  return formatMinutes(totalFreeMinutes);
};
