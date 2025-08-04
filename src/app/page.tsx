
'use client';

import { useState, useEffect } from 'react';
import { TimetableForm } from '@/components/timetable-form';
import { TimetableDisplay } from '@/components/timetable-display';
import { CourseDetails } from '@/components/course-details';
import { type TimetableRetrievalOutput, type TimetableRetrievalInput } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { List, CalendarDays, Loader2, BookCopy, Calendar, CalendarClock } from 'lucide-react';
import Cookies from 'js-cookie';
import { getTimetableAction } from './actions';
import { TodaysSchedule } from '@/components/todays-schedule';
import { TomorrowsSchedule } from '@/components/tomorrows-schedule';
import { Button } from '@/components/ui/button';
import { SavePreferences } from '@/components/save-preferences';
import { ContextualMessage } from '@/components/contextual-message';
import { AnalyticsDisplay } from '@/components/analytics-display';
import { ChillModeToggle } from '@/components/chill-mode-toggle';
import { useToast } from '@/hooks/use-toast';
import { DisclaimerDialog } from '@/components/disclaimer-dialog';

const Greeting = ({ name }: { name?: string }) => {
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold">{greeting}</h1>
            {name && (
                <p className="text-sm text-muted-foreground">
                    Welcome back, {name}!
                </p>
            )}
        </div>
    );
};

export default function Home() {
  const [timetableResult, setTimetableResult] = useState<TimetableRetrievalOutput | null>(null);
  const [currentFormValues, setCurrentFormValues] = useState<TimetableRetrievalInput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasSavedPreferences, setHasSavedPreferences] = useState(false);
  const [showFullTimetable, setShowFullTimetable] = useState(false);
  const [today, setToday] = useState('');
  const [isChillMode, setIsChillMode] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const savedChillMode = localStorage.getItem('chillMode');
    if (savedChillMode) {
      setIsChillMode(JSON.parse(savedChillMode));
    }
    
    const now = new Date();
    const istTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const day = istTime.toLocaleDateString('en-US', { weekday: 'long' });
    setToday(day);
  }, []);

  const chillModeMessages = [
    "Attendance check kiya? Chill maar raha hai tu 😒",
    "Skipping class like a pro, aren’t you?",
    "Kyu be, jyada chill ho raha hai?",
    "So... you’re feeling a little too relaxed huh?",
    "Teri timetable bhi tujhe seriously nahi leti 💀 woh kya legi",
    "Even your schedule’s given up on you.",
    "Beta, chill mode se CGPA nahi banta 🥲",
    "Chill Mode won’t raise your GPA, my friend.",
    "Bhai chill maarte maarte semester nikal jaayega 😶",
    "At this rate, you'll chill your way through the whole semester."
  ];

  const handleChillModeChange = (checked: boolean) => {
    setIsChillMode(checked);
    localStorage.setItem('chillMode', JSON.stringify(checked));

    if (checked) {
      const randomMessage = chillModeMessages[Math.floor(Math.random() * chillModeMessages.length)];
      toast({
        title: 'Chill Mode Activated!',
        description: randomMessage,
      });
    }
  }

  const timetableData = timetableResult?.timetable;
  const courseDetails = timetableResult?.courses;

  const handleClearPreferences = () => {
    Cookies.remove('timetablePreferences');
    setHasSavedPreferences(false);
    setTimetableResult(null);
    setShowFullTimetable(false);
    setCurrentFormValues(null);
  };

  useEffect(() => {
    const savedPrefsCookie = Cookies.get('timetablePreferences');
    if (savedPrefsCookie) {
      try {
        const savedPrefs = JSON.parse(savedPrefsCookie) as TimetableRetrievalInput;
        setHasSavedPreferences(true);
        setIsLoading(true);
        setCurrentFormValues(savedPrefs);
        getTimetableAction(savedPrefs)
          .then(result => {
            if (result.success && result.data) {
              setTimetableResult(result.data);
            } else {
              handleClearPreferences();
            }
          })
          .finally(() => setIsLoading(false));
      } catch (e) {
        handleClearPreferences();
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
      setHasSavedPreferences(false);
    }
  }, []);

  if (isLoading) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
        <DisclaimerDialog />
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading your schedule...</p>
      </main>
    );
  }

  if (hasSavedPreferences && timetableResult) {
    if (showFullTimetable) {
        return (
            <main className="flex flex-col items-center justify-start min-h-screen bg-background p-4 pt-12 md:pt-24">
                 <DisclaimerDialog />
                 <div className="w-full max-w-7xl flex justify-between items-center mb-6 px-2">
                    <h1 className="text-2xl font-bold text-primary">Full Timetable</h1>
                    <Button variant="outline" onClick={() => setShowFullTimetable(false)}>Back to Dashboard</Button>
                </div>
                <div className='w-full max-w-7xl'>
                    <Tabs defaultValue="timetable" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:hidden glassmorphism">
                        <TabsTrigger value="timetable"><CalendarDays className="w-4 h-4 mr-2"/>Timetable</TabsTrigger>
                        <TabsTrigger value="courses"><List className="w-4 h-4 mr-2"/>Courses</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="timetable" className="md:block">
                        {timetableData && <TimetableDisplay data={timetableData} />}
                    </TabsContent>
                    
                    <TabsContent value="courses" className="md:block">
                        {courseDetails && <CourseDetails courses={courseDetails} />}
                    </TabsContent>
                    
                    <div className="hidden md:block mt-6">
                        {courseDetails && <CourseDetails courses={courseDetails} />}
                    </div>
                    </Tabs>
                </div>
            </main>
        );
    }
    return (
       <main className="flex flex-col items-center justify-start min-h-screen bg-background p-4 pt-12 md:pt-16">
          <DisclaimerDialog />
          <div className="w-full max-w-4xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 md:mb-8 px-2 gap-4">
                <Greeting name={currentFormValues?.name} />
                <div className="flex gap-2 md:gap-4 self-start md:self-center items-center">
                    <ChillModeToggle isChecked={isChillMode} onCheckedChange={handleChillModeChange} />
                    <Button size="sm" onClick={() => setShowFullTimetable(true)}>Full Timetable</Button>
                    <Button size="sm" variant="outline" onClick={handleClearPreferences}>Change</Button>
                </div>
            </div>

            <div className="w-full flex flex-col items-center">
                <ContextualMessage timetable={timetableResult.timetable} isChillMode={isChillMode} />
                {today && timetableResult.timetable[today] && (
                  <AnalyticsDisplay 
                    todaysSchedule={timetableResult.timetable[today]}
                    fullTimetable={timetableResult.timetable}
                  />
                )}
                <Tabs defaultValue="today" className="w-full max-w-2xl mt-6">
                    <TabsList className="grid w-full grid-cols-2 glassmorphism">
                    <TabsTrigger value="today"><CalendarClock className="w-4 h-4 mr-2"/>Today</TabsTrigger>
                    <TabsTrigger value="tomorrow"><Calendar className="w-4 h-4 mr-2"/>Tomorrow</TabsTrigger>
                    </TabsList>
                    <TabsContent value="today" className="mt-6 flex justify-center">
                    <TodaysSchedule data={timetableResult.timetable} />
                    </TabsContent>
                    <TabsContent value="tomorrow" className="mt-6 flex justify-center">
                    <TomorrowsSchedule data={timetableResult.timetable} />
                    </TabsContent>
                </Tabs>
            </div>
          </div>
       </main>
    );
  }

  return (
    <main className="flex flex-col items-center justify-start min-h-screen bg-background p-4 pt-12 md:pt-24">
      <DisclaimerDialog />
      <div className="w-full flex flex-col items-center gap-6">
        <TimetableForm 
          onTimetableLoad={(data, values) => {
            setTimetableResult(data);
            setCurrentFormValues(values);
            setShowFullTimetable(true);
          }}
          setIsLoading={setIsLoading} 
          isLoading={isLoading && !timetableResult}
        />
        
        {timetableResult && currentFormValues && !hasSavedPreferences && (
          <SavePreferences
            values={currentFormValues}
            onSave={() => {
              setHasSavedPreferences(true)
              setShowFullTimetable(false)
            }}
          />
        )}

        {timetableResult && !isLoading && showFullTimetable && (
          <div className='w-full max-w-7xl mt-6'>
            <Tabs defaultValue="timetable" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:hidden glassmorphism">
                <TabsTrigger value="timetable"><CalendarDays className="w-4 h-4 mr-2"/>Timetable</TabsTrigger>
                <TabsTrigger value="courses"><List className="w-4 h-4 mr-2"/>Courses</TabsTrigger>
              </TabsList>
              
              <TabsContent value="timetable" className="md:block">
                {timetableData && <TimetableDisplay data={timetableData} />}
              </TabsContent>
              
              <TabsContent value="courses" className="md:block">
                 {courseDetails && <CourseDetails courses={courseDetails} />}
              </TabsContent>
              
              <div className="hidden md:block mt-6">
                 {courseDetails && <CourseDetails courses={courseDetails} />}
              </div>
            </Tabs>
          </div>
        )}

        {!timetableResult && !isLoading && (
            <div className="text-center mt-16 flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300 dark:text-gray-700"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>
              <p className="mt-4 text-lg font-medium text-gray-500 dark:text-gray-400">Your timetable will appear here.</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">Fill out the form to get started.</p>
            </div>
        )}
      </div>
    </main>
  );
}
