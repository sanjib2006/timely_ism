
import { z } from 'zod';

const CourseInfoSchemaBase = z.object({
  id: z.string().describe("The course identifier, e.g., 'IDC1'."),
  code: z.string().describe("The official course code, e.g., 'NMCI101'."),
  name: z.string().describe("The full name of the course."),
  category: z.string().describe("The category of the course, e.g., 'Theory' or 'Practical'."),
  credits: z.string().optional().describe("The L-T-P credits for the course."),
  venue: z.string().optional().describe("The location or venue of the class.")
});

export const CourseInfoSchema = CourseInfoSchemaBase.extend({
  duration: z.number().optional().describe("Duration of the class in hours.")
});

export const TimetableEntrySchema = z.object({
  time: z.string().describe("The start time of the class, e.g., '8:00'."),
  course: z.string().describe("The name of the course. Use '—' for empty slots."),
  code: z.string().optional().describe("The course code, e.g., 'NMCI101'."),
  venue: z.string().optional().describe("The location or venue of the class."),
  courseDetails: CourseInfoSchema.optional(),
});

export const TimetableDataSchema = z.record(
  z.string().describe("The day of the week, e.g., 'Monday'."),
  z.array(TimetableEntrySchema).describe("A list of timetable entries for that day.")
).describe("A JSON object representing the weekly timetable, with days of the week as keys.");

export const TimetableRetrievalInputSchema = z.object({
  name: z.string().optional(),
  batch: z.string().min(1, 'Batch is required.'),
  semester: z.string().min(1, 'Semester is required.'),
  // Optional for Others structure
  group: z.enum(['Group I', 'Group II']).optional(),
  section: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', '0']).optional(),
  department: z.string().min(1, 'Department is required.'),
  // For Others structure
  program: z.string().optional(),
  branch: z.string().optional(),
});


export const TimetableRetrievalOutputSchema = z.object({
  timetable: TimetableDataSchema,
  courses: z.array(CourseInfoSchemaBase).describe("A list of all unique courses present in the timetable."),
});

export type TimetableEntry = z.infer<typeof TimetableEntrySchema>;
export type TimetableData = z.infer<typeof TimetableDataSchema>;
export type CourseInfo = z.infer<typeof CourseInfoSchema>;
export type TimetableRetrievalOutput = z.infer<typeof TimetableRetrievalOutputSchema>;
export type TimetableRetrievalInput = z.infer<typeof TimetableRetrievalInputSchema>;


export interface DepartmentCourse {
    id: string;
    code: string;
    name: string;
    venue: string;
    credits?: string;
}

export interface DepartmentData {
    [courseType: string]: DepartmentCourse;
}

export interface SectionTemplate {
  commonVenue: string;
  schedule: {
    [day: string]: { time: string; courseId: string; duration?: number }[];
  }
}
