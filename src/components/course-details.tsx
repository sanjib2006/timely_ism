'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { type CourseInfo } from '@/lib/types';
import { Book, Tag, Type, Award, MapPin } from 'lucide-react';

interface CourseDetailsProps {
  courses: CourseInfo[];
}

export function CourseDetails({ courses }: CourseDetailsProps) {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <Card className="w-full max-w-7xl glassmorphism shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl font-semibold text-primary">Course Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-white/20">
                <TableHead className="font-semibold text-primary/90"><Book className="inline-block mr-2 h-4 w-4 opacity-70" />Course Name</TableHead>
                <TableHead className="font-semibold text-primary/90"><Tag className="inline-block mr-2 h-4 w-4 opacity-70" />Code</TableHead>
                <TableHead className="font-semibold text-primary/90"><Type className="inline-block mr-2 h-4 w-4 opacity-70" />Category</TableHead>
                <TableHead className="font-semibold text-primary/90"><MapPin className="inline-block mr-2 h-4 w-4 opacity-70" />Venue</TableHead>
                <TableHead className="font-semibold text-primary/90"><Award className="inline-block mr-2 h-4 w-4 opacity-70" />Credits</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.id} className="border-b-0">
                  <TableCell className="font-medium">{course.name}</TableCell>
                  <TableCell>{course.code}</TableCell>
                  <TableCell>{course.category}</TableCell>
                  <TableCell>{course.venue || 'N/A'}</TableCell>
                  <TableCell>{course.credits || 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
