
'use server';

import { z } from "zod";
import timetableData from '@/data/timetable-data';
import type { TimetableRetrievalOutput, CourseInfo, TimetableData, TimetableEntry, DepartmentData, SectionTemplate } from '@/lib/types';
import { btechFirstYearData } from "@/data/btech-first-year-data";

const formSchema = z.object({
  batch: z.string().min(1, 'Batch is required.'),
  semester: z.string().min(1, 'Semester is required.'),
  department: z.string().min(1, 'Department is required.'),
  
  // For B.Tech 1st Year
  group: z.enum(['Group I', 'Group II']).optional(),
  section: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', '0']).optional(),

  // For Others
  program: z.string().optional(),
  branch: z.string().optional(),
  name: z.string().optional(),
});


export type TimetableRetrievalInput = z.infer<typeof formSchema>;

function getCourseDetails(
  courseId: string, 
  department: string, 
  section: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | '0',
  groupData: {
    commonCourses: Record<string, any>;
    departmentCourses: Record<string, any>;
    timetableTemplate: Record<string, any>;
  }
): (CourseInfo & { venue: string }) | null {
  const commonCourse = groupData.commonCourses[courseId as keyof typeof groupData.commonCourses];
  if (commonCourse) {
    const sectionData = groupData.timetableTemplate[section];
    const venue = commonCourse.venue || (sectionData && sectionData.commonVenue);
    return {
      id: courseId,
      code: commonCourse.code,
      name: commonCourse.name,
      category: commonCourse.category || 'Common',
      credits: commonCourse.credits,
      venue: venue
    };
  }

  const deptCourses = groupData.departmentCourses[department as keyof typeof groupData.departmentCourses] as DepartmentData;
  if (deptCourses) {
      const course = Object.values(deptCourses).find(c => c.id === courseId);
      if(course) {
        let venue = course.venue;
        if (courseId === 'IDC2') {
          switch (section) {
            case 'A': case 'E': venue = 'NLHC G1'; break;
            case 'B': case 'F': venue = 'NLHC G2'; break;
            case 'C': case 'G': venue = 'NLHC G3'; break;
            case 'D': case 'H': venue = 'NLHC G4'; break;
            default: venue = 'NLHC';
          }
        }
        return {
            id: courseId,
            code: course.code,
            name: course.name,
            category: 'Departmental',
            credits: course.credits,
            venue: venue
        };
      }
  }

  return null;
}

async function getTimetableForOthers(input: TimetableRetrievalInput): Promise<{ success: boolean; data?: TimetableRetrievalOutput, error?: string }> {
    const { department, program, branch, semester } = input;
    if (!program || !branch) {
      return { success: false, error: 'Program and Branch are required for this batch.' };
    }

    const yearData = (timetableData as any)['Others'];
    const deptData = yearData[department as keyof typeof yearData];
    if (!deptData) return { success: false, error: `No data for department: ${department}` };

    const programData = deptData[program as keyof typeof deptData];
    if (!programData) return { success: false, error: `No data for program: ${program}` };
    
    const branchData = programData[branch.toLowerCase() as keyof typeof programData];
    if (!branchData) return { success: false, error: `No data for branch: ${branch}` };

    const semesterData = branchData[semester as keyof typeof branchData];
    if (!semesterData) return { success: false, error: `No data for semester: ${semester}` };
    
    const { courses, schedule } = semesterData;

    const finalTimetable: TimetableData = {};
    const addedCourses = new Map<string, CourseInfo>();
    const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    for (const day of daysOfWeek) {
        finalTimetable[day] = timeSlots.map(time => ({ time, course: '—' }));
    }

    for (const day of daysOfWeek) {
        const daySchedule = schedule[day as keyof typeof schedule] || [];
        for (const classInfo of daySchedule) {
            const courseDetails = courses.find(c => c.id === classInfo.courseId);
            if (courseDetails) {
                const entryIndex = finalTimetable[day].findIndex(e => e.time === classInfo.time);
                if (entryIndex !== -1) {
                    finalTimetable[day][entryIndex] = {
                        time: classInfo.time,
                        course: courseDetails.name,
                        code: courseDetails.code,
                        venue: courseDetails.venue,
                        courseDetails: {
                          ...courseDetails,
                          duration: 1
                        }
                    };
                }
                if (!addedCourses.has(courseDetails.code)) {
                    addedCourses.set(courseDetails.code, courseDetails);
                }
            }
        }
    }

    return {
        success: true,
        data: {
            timetable: finalTimetable,
            courses: Array.from(addedCourses.values())
        }
    };
}


export async function getTimetableAction(input: TimetableRetrievalInput): Promise<{ success: boolean; data?: TimetableRetrievalOutput, error?: string }> {
  try {
    const validatedInput = formSchema.parse(input);
    const { batch } = validatedInput;

    if (batch === 'Others') {
        return getTimetableForOthers(validatedInput);
    }
    
    // Logic for B.Tech 1st Year
    const { semester, group, department, section } = validatedInput;
     if (!group || !section) {
      return { success: false, error: 'Group and Section are required.' };
    }

    const yearData = (btechFirstYearData as any);
    
    const semesterData = yearData[semester as keyof typeof yearData];
    if (!semesterData) {
        return { success: false, error: `No data available for ${semester} in B.Tech 1st Year` };
    }

    const groupData = semesterData[group as keyof typeof semesterData];
    if (!groupData) {
      return { success: false, error: `Invalid group: ${group}` };
    }

    const sectionTemplate = groupData.timetableTemplate[section] as SectionTemplate;
    if (!sectionTemplate) {
      return { success: false, error: `Invalid section: ${section} for ${group}` };
    }
    
    let baseSchedule = sectionTemplate.schedule;
    
    // Check for department-specific schedule overrides
    const deptScheduleOverride = sectionTemplate.departmentSchedules?.[department];
    if (deptScheduleOverride) {
        baseSchedule = JSON.parse(JSON.stringify(baseSchedule)); // Deep copy to avoid mutation
        for (const day in deptScheduleOverride) {
            if (baseSchedule[day]) {
                deptScheduleOverride[day].forEach(overrideClass => {
                    // Find and remove any existing class at the override time
                    baseSchedule[day] = baseSchedule[day].filter(c => c.time !== overrideClass.time);
                    // Add the override class
                    baseSchedule[day].push(overrideClass);
                });
            } else {
                 baseSchedule[day] = deptScheduleOverride[day];
            }
        }
    }


    const finalTimetable: TimetableData = {};
    const addedCourses = new Map<string, CourseInfo>();
    const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

    for (const day of ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]) {
      const daySchedule = baseSchedule[day as keyof typeof sectionTemplate.schedule] || [];
      const dayEntries: TimetableEntry[] = [];
      
      const dayScheduleMap = new Map<string, { courseId: string; duration: number }>();
      daySchedule.forEach(item => {
        dayScheduleMap.set(item.time, { courseId: item.courseId, duration: item.duration || 1 });
      });

      for (let i = 0; i < timeSlots.length; i++) {
        const slot = timeSlots[i];
        const scheduledClass = dayScheduleMap.get(slot);

        if (scheduledClass) {
          const courseDetails = getCourseDetails(scheduledClass.courseId, department, section, groupData);
          if (courseDetails) {
            const duration = scheduledClass.duration || 1;
            const entry = {
              time: slot,
              course: courseDetails.name,
              code: courseDetails.code,
              venue: courseDetails.venue,
              courseDetails: {
                  id: courseDetails.id,
                  code: courseDetails.code,
                  name: courseDetails.name,
                  category: courseDetails.category,
                  credits: courseDetails.credits,
                  venue: courseDetails.venue,
                  duration: duration,
              }
            };
            
             for (let j = 0; j < duration; j++) {
              if (i + j < timeSlots.length) {
                const currentSlot = timeSlots[i+j];
                const existingEntryIndex = dayEntries.findIndex(e => e.time === currentSlot);
                if (existingEntryIndex !== -1) {
                    dayEntries[existingEntryIndex] = { ...entry, time: currentSlot };
                } else {
                    dayEntries.push({ ...entry, time: currentSlot });
                }
              }
            }

            i += duration - 1;

            if (!addedCourses.has(courseDetails.code)) {
              addedCourses.set(courseDetails.code, {
                id: courseDetails.id,
                code: courseDetails.code,
                name: courseDetails.name,
                category: courseDetails.category,
                credits: courseDetails.credits,
                venue: courseDetails.venue
              });
            }
          } else {
             dayEntries.push({ time: slot, course: '—' });
          }
        } else {
            const isOccupied = dayEntries.some(e => e.time === slot);
            if (!isOccupied) {
                dayEntries.push({ time: slot, course: '—' });
            }
        }
      }

      const finalDayEntries: TimetableEntry[] = [];
      for(const slot of timeSlots){
          const entry = dayEntries.find(e => e.time === slot);
          if(entry){
              finalDayEntries.push(entry);
          } else {
              finalDayEntries.push({ time: slot, course: '—' });
          }
      }
      finalTimetable[day] = finalDayEntries;
    }

    const result: TimetableRetrievalOutput = {
      timetable: finalTimetable,
      courses: Array.from(addedCourses.values()),
    };
    
    return { success: true, data: result };

  } catch (error) {
    console.error("Error in getTimetableAction:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: `Invalid input: ${error.message}` };
    }
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: `An unexpected error occurred while fetching the timetable. Details: ${errorMessage}` };
  }
}
