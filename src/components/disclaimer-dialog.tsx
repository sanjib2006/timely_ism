
'use client';

import { useState, useEffect } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { AlertTriangle } from 'lucide-react';

export function DisclaimerDialog() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const disclaimerSeen = localStorage.getItem('disclaimerSeen');
    if (!disclaimerSeen) {
      setIsOpen(true);
    }
  }, []);

  const handleAcknowledge = () => {
    localStorage.setItem('disclaimerSeen', 'true');
    setIsOpen(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className="glassmorphism">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <AlertTriangle className="text-amber-500" />
            Disclaimer
          </AlertDialogTitle>
          <AlertDialogDescription className="pt-4 space-y-3 text-muted-foreground">
            <p>
              This is a personal, time-pass project and not an official IIT (ISM) Dhanbad timetable app.
            </p>
            <p>
              While I’ve tried to make it helpful, it does not guarantee 100% accuracy.
              Always refer to MIS and official emails for the most reliable class schedule.
            </p>
            <p>
              If you notice any mistakes or timetable changes, feel free to contact me—I’ll try to fix it! You can find me on{' '}
              <a href="https://github.com/sanjib2006" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">GitHub</a> or{' '}
              <a href="https://linkedin.com/in/sanjib-behera06" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">LinkedIn</a>.
            </p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={handleAcknowledge}>
            Acknowledge & Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
