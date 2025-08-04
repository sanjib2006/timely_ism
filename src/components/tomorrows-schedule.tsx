
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type TimetableData, type TimetableEntry } from '@/lib/types';
import { Calendar, BookOpen, MapPin, Code, Sunset, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CourseDialogContent } from './course-dialog-content';

interface TomorrowsScheduleProps {
    data: TimetableData;
}

const CourseCard = ({ entry }: { entry: TimetableEntry; }) => {
    const getEndTime = (startTime: string) => {
        const durationInMinutes = 50;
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
                <Card className={cn("glassmorphism transition-all border w-full cursor-pointer", "border-blue-500/50 hover:bg-white/10")}>
                    <CardContent className="p-4 flex gap-4 items-start">
                        <div className="flex-grow">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                <Clock size={16} />
                                <span>{entry.time} - {getEndTime(entry.time)}</span>
                            </div>
                            <h3 className="font-semibold text-lg text-primary flex items-center gap-2 mb-1">
                                <BookOpen size={20} />
                                {entry.course}
                            </h3>
                            <div className="text-sm text-muted-foreground space-y-1">
                                {entry.code && (
                                    <p className="flex items-center gap-2 font-mono break-all">
                                        <Code size={16} />
                                        <span>{entry.code}</span>
                                    </p>
                                )}
                                {entry.venue && (
                                    <p className="flex items-center gap-2">
                                        <MapPin size={16} />
                                        <span className="break-words">{entry.venue}</span>
                                    </p>
                                )}
                            </div>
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
export function TomorrowsSchedule({ data }: TomorrowsScheduleProps) {
    const [tomorrow, setTomorrow] = useState('');

    useEffect(() => {
        const getTomorrow = () => {
            const now = new Date();
            const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
            const tomorrowDate = new Date(istTime);
            tomorrowDate.setDate(istTime.getDate() + 1);
            
            const day = tomorrowDate.toLocaleDateString('en-US', { weekday: 'long' });
            setTomorrow(day);
        };
        getTomorrow();
    }, []);

    if (!tomorrow) return null;

    const tomorrowsClassesRaw = data[tomorrow]?.filter(entry => entry.course !== '—') || [];

    // De-duplicate classes that span multiple hours
    const tomorrowsClasses = tomorrowsClassesRaw.reduce((acc, current) => {
        if (!acc.some(item => item.time === current.time && item.course === current.course)) {
            acc.push(current);
        }
        return acc;
    }, [] as TimetableEntry[]);
    
    return (
        <div className="w-full max-w-2xl">
            <CardHeader className="p-2 mb-2">
                <CardTitle className="text-primary text-xl flex items-center gap-2">
                    <Calendar size={24} />
                    Tomorrow's Schedule ({tomorrow})
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-0">
                {tomorrowsClasses.length === 0 ? (
                    <Card className="w-full glassmorphism">
                        <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                            <Sunset className="w-16 h-16 text-muted-foreground/50 mb-4" />
                            <p className="text-lg font-medium">No classes scheduled for tomorrow.</p>
                            <p className="text-muted-foreground">Enjoy your day!</p>
                        </CardContent>
                    </Card>
                ) : (
                    tomorrowsClasses.map((entry, index) => (
                        <CourseCard key={`tomorrow-${index}`} entry={entry} />
                    ))
                )}
            </CardContent>
        </div>
    );
}
