
'use client';

import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { type TimetableData, type TimetableEntry, type CourseInfo } from '@/lib/types';
import { BookOpen, Clock, MapPin, Code } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';
import { CourseDialogContent } from './course-dialog-content';

interface TimetableDisplayProps {
  data: TimetableData;
}

const getTimeSlots = (data: TimetableData): string[] => {
  const allSlots = new Set<string>();
  Object.values(data).forEach(dayEntries => {
    dayEntries.forEach(entry => allSlots.add(entry.time));
  });
  return Array.from(allSlots).sort((a, b) => {
    return parseInt(a.replace(':', '')) - parseInt(b.replace(':', ''));
  });
};

const findEntryForTime = (entries: TimetableEntry[], time: string): TimetableEntry | undefined => {
  return entries.find(entry => entry.time === time);
};

function TimetableGrid({ data, days, timeSlots }: { data: TimetableData, days: string[], timeSlots: string[] }) {
  const lunchLetters = "LUNCH".split('');

  return (
    <div className="w-full max-w-7xl mt-8">
      <div className="overflow-x-auto rounded-lg glassmorphism shadow-lg">
        <Table className="border-collapse border-spacing-0 min-w-full">
          <TableHeader>
            <TableRow className="border-b border-white/20">
              <TableHead className="font-semibold min-w-[100px] sticky left-0 bg-background/50 backdrop-blur-sm z-10 text-primary/90">Day</TableHead>
              {timeSlots.map(slot => (
                <React.Fragment key={slot}>
                  <TableHead className="font-semibold text-center min-w-[140px] text-primary/90">
                    <div className="flex items-center justify-center gap-2">
                        <Clock className="h-4 w-4 opacity-70" />
                        {slot}
                    </div>
                  </TableHead>
                  {slot === '12:00' && (
                    <TableHead className="text-center font-bold text-muted-foreground bg-white/5 p-2 align-middle min-w-[60px]" />
                  )}
                </React.Fragment>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {days.map((day, dayIndex) => (
              <TableRow key={day} className="border-b border-white/10 last:border-b-0">
                <TableCell className="font-semibold sticky left-0 bg-background/50 backdrop-blur-sm z-10">{day}</TableCell>
                {timeSlots.map(slot => {
                  const entry = findEntryForTime(data[day] || [], slot);
                  const courseDetails = entry?.courseDetails;
                  return (
                    <React.Fragment key={`${day}-${slot}`}>
                      <TableCell className="align-top p-1 h-[140px]">
                        {entry && entry.course && entry.course !== '—' && courseDetails ? (
                          <CourseCell entry={entry} courseDetails={courseDetails} />
                        ) : (
                          <div className="h-full flex items-center justify-center">
                              <span className="text-muted-foreground/50 text-2xl">—</span>
                          </div>
                        )}
                      </TableCell>
                      {slot === '12:00' && 
                        <TableCell className="bg-white/5 text-center font-bold text-muted-foreground p-1 align-middle text-xs">
                          {lunchLetters[dayIndex]}
                        </TableCell>
                      }
                    </React.Fragment>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function TimetableMobileList({ data, days, timeSlots }: { data: TimetableData, days: string[], timeSlots: string[] }) {
    const today = new Date().toLocaleString('en-us', { weekday: 'long' });
    const defaultDay = days.includes(today) ? today : days[0];

    return (
        <div className="w-full">
            <Tabs defaultValue={defaultDay} className="w-full">
                <TabsList className="grid w-full grid-cols-5 h-auto glassmorphism">
                    {days.map(day => (
                        <TabsTrigger key={day} value={day} className="flex-col gap-1.5 py-2 px-1 text-xs h-full data-[state=active]:bg-primary/80 data-[state=active]:text-primary-foreground">
                          <span>{day.substring(0,3)}</span>
                        </TabsTrigger>
                    ))}
                </TabsList>
                {days.map(day => (
                    <TabsContent key={day} value={day} className="mt-4">
                        <div className="space-y-3">
                        {timeSlots.map(slot => {
                           const entry = findEntryForTime(data[day] || [], slot);
                           const courseDetails = entry?.courseDetails;
                           if (entry && entry.course !== '—' && courseDetails) {
                               return (
                                   <CourseCell key={slot} entry={entry} courseDetails={courseDetails} isMobile />
                               );
                           }
                           return null;
                        })}
                        {data[day].filter(e => e.course !== '—').length === 0 && (
                             <Card className="border-dashed glassmorphism">
                                <CardContent className="p-8 flex flex-col items-center justify-center">
                                    <p className="text-muted-foreground">No classes scheduled for {day}.</p>
                                </CardContent>
                            </Card>
                        )}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}

const CourseCell = ({ entry, courseDetails, isMobile = false }: { entry: TimetableEntry, courseDetails: CourseInfo, isMobile?: boolean }) => {
    
    if (isMobile) {
      return (
        <Dialog>
            <DialogTrigger asChild>
              <Card className="flex items-start text-left cursor-pointer glassmorphism hover:bg-white/20 transition-colors shadow-md">
                 <div className="p-3 text-center border-r border-white/20 bg-primary/20">
                    <p className="font-bold text-sm text-primary whitespace-nowrap">{entry.time}</p>
                    <p className="text-xs text-muted-foreground">{parseInt(entry.time.split(':')[0]) >= 12 ? 'PM' : 'AM'}</p>
                </div>
                <CardContent className="p-3 flex-1 min-w-0">
                  <p className="font-semibold text-primary flex items-start gap-2 text-sm leading-tight">
                    <BookOpen size={16} className="shrink-0 mt-0.5 opacity-80"/> 
                    <span className="flex-1 break-words">{entry.course}</span>
                  </p>
                   {entry.code && (
                    <p className="text-xs text-muted-foreground font-mono mt-1 flex items-center gap-2">
                        <Code size={14} className="shrink-0" />
                        <span className="break-words">{entry.code}</span>
                    </p>
                   )}
                  {entry.venue && (
                    <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                      <MapPin size={14} className="shrink-0"/> 
                      <span className="break-words">{entry.venue}</span>
                    </p>
                  )}
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] glassmorphism">
                <CourseDialogContent courseDetails={courseDetails} />
            </DialogContent>
        </Dialog>
      );
    }
    
    return (
        <Dialog>
            <DialogTrigger asChild>
                 <div className={cn("h-full text-left cursor-pointer hover:bg-white/20 transition-colors rounded-md p-2 flex flex-col glassmorphism shadow-md")}>
                    <div className="flex-grow flex flex-col min-w-0">
                      <p className="font-semibold text-primary text-sm leading-tight break-words">
                        {entry.course}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono mt-1 flex items-center gap-1.5">
                        <Code size={14} className="shrink-0" />
                        <span className="break-words">{entry.code}</span>
                      </p>
                      <div className="mt-auto pt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin size={14} className="shrink-0" />
                        <p className="break-words">
                          {entry.venue}
                        </p>
                      </div>
                    </div>
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] glassmorphism">
                <CourseDialogContent courseDetails={courseDetails} />
            </DialogContent>
        </Dialog>
    );
};

export function TimetableDisplay({ data }: TimetableDisplayProps) {
  const isMobile = useIsMobile();
  const days = useMemo(() => Object.keys(data), [data]);
  const timeSlots = useMemo(() => getTimeSlots(data), [data]);

  if (days.length === 0) {
    return null;
  }
  
  if (isMobile) {
    return <TimetableMobileList data={data} days={days} timeSlots={timeSlots} />;
  }
  
  return <TimetableGrid data={data} days={days} timeSlots={timeSlots} />;
}
