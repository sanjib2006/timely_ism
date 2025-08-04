
'use client';

import { useState, useEffect } from 'react';
import { type TimetableData, type TimetableEntry } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { getTodaysWorkload } from '@/lib/analytics';
import type { Message } from '@/lib/messages';

interface ContextualMessageProps {
    timetable: TimetableData;
    isChillMode: boolean;
}

const getDistinctClasses = (daySchedule: TimetableEntry[]): TimetableEntry[] => {
    if (!daySchedule) return [];
    const seen = new Set<string>();
    return daySchedule.filter(entry => {
        if (entry.course === '—' || !entry.courseDetails) return false;
        
        const duration = entry.courseDetails.duration || 1;
        const identifier = `${entry.time}-${entry.course}-${duration}`;
        
        if (seen.has(identifier)) {
            return false;
        } else {
            seen.add(identifier);
            return true;
        }
    });
};

export function ContextualMessage({ timetable, isChillMode }: ContextualMessageProps) {
    const [message, setMessage] = useState<Message | null>(null);

    useEffect(() => {
        const getMessages = async () => {
          if (isChillMode) {
            return await import('@/lib/chill-messages');
          }
          return await import('@/lib/messages');
        };

        const determineMessage = async () => {
            const messages = await getMessages();
            
            const now = new Date();
            const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
            const currentDay = istTime.toLocaleDateString('en-US', { weekday: 'long' });
            const currentHour = istTime.getHours();
            const currentTimeInMinutes = currentHour * 60 + istTime.getMinutes();

            const todaysClasses = getDistinctClasses(timetable[currentDay] || []);
            const workload = getTodaysWorkload(todaysClasses, timetable);

            if (currentHour === 13) {
                const randomMessage = messages.lunchTimeMessages[Math.floor(Math.random() * messages.lunchTimeMessages.length)];
                setMessage(randomMessage);
                return;
            }

            const liveClass = todaysClasses.find(entry => {
                const [startHour, startMinute] = entry.time.split(':').map(Number);
                const classStartTimeInMinutes = startHour * 60 + startMinute;
                const durationInMinutes = (entry.courseDetails?.duration || 1) * 60 - 10;
                const classEndTimeInMinutes = classStartTimeInMinutes + durationInMinutes;
                return currentTimeInMinutes >= classStartTimeInMinutes && currentTimeInMinutes < classEndTimeInMinutes;
            });
            
            if (liveClass) {
                const [startHour, startMinute] = liveClass.time.split(':').map(Number);
                const classStartTimeInMinutes = startHour * 60 + startMinute;
                const elapsed = currentTimeInMinutes - classStartTimeInMinutes;
                const durationInMinutes = (liveClass.courseDetails?.duration || 1) * 60 - 10;
                const progress = (elapsed / durationInMinutes) * 100;

                let selectedMessages;
                const isLab = liveClass.course.toLowerCase().includes('lab');

                if (isLab && messages.labMessages) {
                    selectedMessages = messages.labMessages;
                } else if (elapsed <= 10) {
                    selectedMessages = messages.justStartedMessages;
                } else if (progress > 70) {
                    selectedMessages = messages.almostOverMessages;
                } else {
                    selectedMessages = messages.runningClassMessages;
                }
                
                const randomMessageTemplate = selectedMessages[Math.floor(Math.random() * selectedMessages.length)];
                const formattedMessage = randomMessageTemplate.text.replace('{venue}', liveClass.venue || 'class');
                setMessage({ text: formattedMessage, icon: randomMessageTemplate.icon });
                return;
            }
            
            const upcomingClass = todaysClasses.find(entry => {
                const [startHour, startMinute] = entry.time.split(':').map(Number);
                const classStartTimeInMinutes = startHour * 60 + startMinute;
                return classStartTimeInMinutes > currentTimeInMinutes && classStartTimeInMinutes - currentTimeInMinutes <= 30;
            });

            if (upcomingClass) {
                const [startHour, startMinute] = upcomingClass.time.split(':').map(Number);
                const classStartTimeInMinutes = startHour * 60 + startMinute;
                const minutesToClass = classStartTimeInMinutes - currentTimeInMinutes;

                const randomMessageTemplate = messages.upcomingClassMessages[Math.floor(Math.random() * messages.upcomingClassMessages.length)];
                const formattedMessage = randomMessageTemplate.text
                    .replace('{time}', `${minutesToClass} mins`)
                    .replace('{course}', upcomingClass.course)
                    .replace('{venue}', upcomingClass.venue || 'class');

                setMessage({ text: formattedMessage, icon: randomMessageTemplate.icon });
                return;
            }
            
            if (currentDay === 'Saturday' || currentDay === 'Sunday') {
                if (todaysClasses.length > 0) {
                     const randomIndex = Math.floor(Math.random() * messages.workingDayRoastMessages.length);
                     setMessage(messages.workingDayRoastMessages[randomIndex]);
                } else {
                    setMessage({ ...messages.greetingMessages[0], text: `It's the weekend! Relax and recharge.` });
                }
                return;
            }

            if (workload === 'Busiest Day' && messages.packedDayMessages) {
                const randomIndex = Math.floor(Math.random() * messages.packedDayMessages.length);
                setMessage(messages.packedDayMessages[randomIndex]);
                return;
            }

            if (workload === 'Light Day') {
                const randomIndex = Math.floor(Math.random() * messages.lazyDayMessages.length);
                setMessage(messages.lazyDayMessages[randomIndex]);
                return;
            }
            
            if (todaysClasses.length > 0) {
                 const randomIndex = Math.floor(Math.random() * messages.freeTimeMessages.length);
                 setMessage(messages.freeTimeMessages[randomIndex]);
            } else {
                setMessage({ ...messages.greetingMessages[0], text: "No classes today. Enjoy the freedom!" });
            }
        };

        determineMessage();

    }, [timetable, isChillMode]);

    if (!message) {
        return null;
    }

    const Icon = message.icon;

    return (
        <Card className="w-full max-w-2xl glassmorphism border-dashed">
            <CardContent className="p-4">
                <div className="flex items-center justify-center gap-3 text-center">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">{message.text}</p>
                </div>
            </CardContent>
        </Card>
    );
}
