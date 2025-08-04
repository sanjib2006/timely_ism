
'use client';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Moon } from 'lucide-react';

interface ChillModeToggleProps {
  isChecked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export function ChillModeToggle({ isChecked, onCheckedChange }: ChillModeToggleProps) {
  return (
    <div className="flex items-center space-x-2">
      <Switch
        id="chill-mode"
        checked={isChecked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-purple-500"
      />
      <Label htmlFor="chill-mode" className="flex items-center gap-1.5 cursor-pointer">
        <Moon className="h-4 w-4 text-purple-400" />
        <span className="text-sm">Chill Mode</span>
      </Label>
    </div>
  );
}
