
'use client';

import { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type TimetableData, type TimetableEntry } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, MapPin, Code, Sunset, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { CourseDialogContent } from './course-dialog-content';

interface TodaysScheduleProps {
    data: TimetableData;
}

const CourseCard = ({ entry, status, currentTime }: { entry: TimetableEntry; status: 'live' | 'upcoming' | 'past'; currentTime: string }) => {
    const [progress, setProgress] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);

    const durationInMinutes = 50;

    useEffect(() => {
        if (status !== 'live') return;
        
        const calculateProgress = () => {
            const [currentHour, currentMinute] = currentTime.split(':').map(Number);
            const nowInMinutes = currentHour * 60 + currentMinute;
            
            const [startHour, startMinute] = entry.time.split(':').map(Number);
            const startInMinutes = startHour * 60 + startMinute;
            const endInMinutes = startInMinutes + durationInMinutes;

            const currentElapsed = nowInMinutes - startInMinutes;
            
            const calculatedProgress = Math.max(0, Math.min(100, (currentElapsed / durationInMinutes) * 100));
            setProgress(calculatedProgress);

            const remainingMinutes = Math.max(0, Math.ceil(endInMinutes - nowInMinutes));
            setTimeLeft(remainingMinutes);
        };
        
        calculateProgress();
        const interval = setInterval(calculateProgress, 1000 * 30);
        
        return () => clearInterval(interval);

    }, [currentTime, entry.time, status]);

    const getEndTime = (startTime: string) => {
        const [hour, minute] = startTime.split(':').map(Number);
        const date = new Date();
        date.setHours(hour, minute, 0, 0);
        date.setMinutes(date.getMinutes() + durationInMinutes);
        return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    }
    
    if (!entry.courseDetails) return null;

    return (
       <Dialog>
            <DialogTrigger asChild>
                <Card
                    className={cn(
                        'group glassmorphism transition-all w-full cursor-pointer',
                        status === 'live' && 'border-red-500 shadow-lg shadow-red-500/20',
                        status === 'upcoming' && 'border-amber-500 border-dashed',
                        status === 'past' && 'opacity-60'
                    )}
                >
                    <CardContent className="p-4 flex gap-4 items-start">
                        <div className="flex-grow">
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock size={16} />
                                    <span>{entry.time} - {getEndTime(entry.time)}</span>
                                </div>
                                {status === 'live' && <Badge variant="default" className="bg-red-500 hover:bg-red-500/90 text-white animate-pulse">Live</Badge>}
                                {status === 'upcoming' && <Badge variant="default" className="bg-amber-500 hover:bg-amber-500/90 text-amber-950">Upcoming</Badge>}
                            </div>
                            <h3 className="font-semibold text-lg text-primary flex items-center gap-2 mb-1">
                                <BookOpen size={20} />
                                {entry.course}
                            </h3>
                            <div className="text-sm text-muted-foreground space-y-1">
                                {entry.code && (
                                    <p className="flex items-center gap-2 font-mono">
                                        <Code size={16} />
                                        <span>{entry.code}</span>
                                    </p>
                                )}
                                {entry.venue && (
                                    <p className="flex items-center gap-2">
                                        <MapPin size={16} />
                                        <span>{entry.venue}</span>
                                    </p>
                                )}
                            </div>
                            {status === 'live' && (
                                <div className="mt-4">
                                    <Progress value={progress} className="h-2 [&>div]:bg-red-500" />
                                    <div className="flex justify-between items-center text-xs mt-1 text-muted-foreground">
                                        <span>{timeLeft > 0 ? `${timeLeft} min left` : 'Ending soon...'}</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                                            {Math.round(progress)}% complete
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] glassmorphism">
                <CourseDialogContent courseDetails={entry.courseDetails} />
            </DialogContent>
        </Dialog>
    );
}

export function TodaysSchedule({ data }: TodaysScheduleProps) {
    const [currentTime, setCurrentTime] = useState('');
    const [today, setToday] = useState('');

    useEffect(() => {
        const updateCurrentTime = () => {
            const now = new Date();
            const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
            
            const day = istTime.toLocaleDateString('en-US', { weekday: 'long' });
            const time = istTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
            
            setCurrentTime(time);
            setToday(day);
        };

        updateCurrentTime();
        const intervalId = setInterval(updateCurrentTime, 1000 * 5);

        return () => clearInterval(intervalId);
    }, []);

    const todaysClassesRaw = data[today]?.filter(entry => entry.course !== '—') || [];
    
    const todaysClasses = todaysClassesRaw.reduce((acc, current) => {
        if (!acc.some(item => item.time === current.time && item.course === current.course)) {
            acc.push(current);
        }
        return acc;
    }, [] as TimetableEntry[]);
    
    let liveClasses: TimetableEntry[] = [];
    let upcomingClasses: TimetableEntry[] = [];
    let pastClasses: TimetableEntry[] = [];
    
    if (currentTime) {
        todaysClasses.forEach(entry => {
            const durationInMinutes = 50;
            const [startHour, startMinute] = entry.time.split(':').map(Number);
            const classStartTimeInMinutes = startHour * 60 + startMinute;
            const classEndTimeInMinutes = classStartTimeInMinutes + durationInMinutes;
            
            const [currentHour, currentMinute] = currentTime.split(':').map(Number);
            const currentTimeInMinutes = currentHour * 60 + currentMinute;
            
            if (currentTimeInMinutes >= classStartTimeInMinutes && currentTimeInMinutes < classEndTimeInMinutes) {
                liveClasses.push(entry);
            } else if (classStartTimeInMinutes > currentTimeInMinutes) {
                upcomingClasses.push(entry);
            } else {
                pastClasses.push(entry);
            }
        });
    }
    
    const noClassesToday = todaysClasses.length === 0;
    const allClassesDone = !noClassesToday && liveClasses.length === 0 && upcomingClasses.length === 0;

    return (
        <div className="w-full max-w-2xl">
            <CardHeader className="p-2 mb-2">
                <CardTitle className="text-primary text-xl flex items-center gap-2">
                    <CalendarCheck size={24} />
                    Today's Schedule ({today})
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-0">
                {noClassesToday ? (
                     <Card className="w-full glassmorphism">
                        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                            <Sunset className="w-16 h-16 text-muted-foreground/50 mb-4" />
                            <p className="text-lg font-medium">No classes scheduled for today.</p>
                            <p className="text-muted-foreground">Enjoy your day off!</p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {liveClasses.length > 0 && (
                            <div className='space-y-3'>
                                <h3 className='font-semibold text-lg px-2 text-red-400'>Live Now</h3>
                                {liveClasses.map((entry, index) => (
                                    <CourseCard key={`live-${index}`} entry={entry} status="live" currentTime={currentTime} />
                                ))}
                            </div>
                        )}

                        {upcomingClasses.length > 0 && (
                             <div className='space-y-3'>
                                <h3 className='font-semibold text-lg px-2 text-amber-400'>Upcoming</h3>
                                {upcomingClasses.map((entry, index) => (
                                    <CourseCard key={`upcoming-${index}`} entry={entry} status="upcoming" currentTime={currentTime} />
                                ))}
                            </div>
                        )}
                        
                        {allClassesDone ? (
                             <Card className="w-full glassmorphism">
                                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                                    <CheckCircle2 className="w-16 h-16 text-gray-400 mb-4" />
                                    <p className="text-lg font-medium">All classes for today are complete.</p>
                                    <p className="text-muted-foreground">Time to relax!</p>
                                </CardContent>
                            </Card>
                        ) : liveClasses.length === 0 && upcomingClasses.length === 0 && pastClasses.length > 0 && (
                            <div className='space-y-3'>
                                <h3 className='font-semibold text-lg px-2 text-gray-400'>Completed</h3>
                                {pastClasses.map((entry, index) => (
                                    <CourseCard key={`past-${index}`} entry={entry} status="past" currentTime={currentTime} />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </div>
    );
}
