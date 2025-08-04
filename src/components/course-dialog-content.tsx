
'use client';

import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { type CourseInfo } from "@/lib/types";
import { Award, MapPin, Type } from "lucide-react";

interface CourseDialogContentProps {
    courseDetails: CourseInfo;
}

export const CourseDialogContent = ({ courseDetails }: CourseDialogContentProps) => (
  <>
      <DialogHeader>
          <DialogTitle className="text-primary">{courseDetails.name}</DialogTitle>
          <DialogDescription>
              {courseDetails.code}
          </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
          <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground flex items-center gap-2"><Type size={14} className="opacity-70 text-primary"/>Category</p>
              <p className="font-medium text-right flex-1">{courseDetails.category}</p>
          </div>
          {courseDetails.venue && (
          <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground flex items-center gap-2"><MapPin size={14} className="opacity-70 text-primary"/>Venue</p>
              <p className="font-medium text-right flex-1">{courseDetails.venue}</p>
          </div>
          )}
          {courseDetails.credits && (
          <div className="flex items-center gap-4">
              <p className="text-sm text-muted-foreground flex items-center gap-2"><Award size={14} className="opacity-70 text-primary"/>Credits</p>
              <p className="font-medium text-right flex-1">{courseDetails.credits}</p>
          </div>
          )}
      </div>
  </>
);
