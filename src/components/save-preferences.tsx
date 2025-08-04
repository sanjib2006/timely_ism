
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Save } from 'lucide-react';
import Cookies from 'js-cookie';
import { useToast } from '@/hooks/use-toast';
import { type TimetableRetrievalInput } from '@/lib/types';

interface SavePreferencesProps {
  values: TimetableRetrievalInput;
  onSave: () => void;
}

export function SavePreferences({ values, onSave }: SavePreferencesProps) {
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  const handleSavePreferences = () => {
    Cookies.set('timetablePreferences', JSON.stringify(values), { expires: 365 });
    setIsSaved(true);
    onSave();
    toast({
      title: 'Preferences Saved',
      description: `Your dashboard is now set up. ${values.name ? `Welcome, ${values.name}!` : ''}`,
    });
  };

  if (isSaved) {
    return null;
  }

  return (
    <Card className="w-full max-w-2xl glassmorphism">
        <CardContent className="p-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                    <CardTitle className="text-base font-semibold">Like this schedule?</CardTitle>
                    <CardDescription className="text-sm">Save your details for quick access to your dashboard.</CardDescription>
                </div>
                <Button variant="outline" onClick={handleSavePreferences} className="w-full md:w-auto">
                    <Save className="mr-2 h-4 w-4" />
                    Save & View Dashboard
                </Button>
            </div>
        </CardContent>
    </Card>
  );
}
