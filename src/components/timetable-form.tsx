
'use client';

import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getTimetableAction } from '@/app/actions';
import { type TimetableRetrievalOutput, type TimetableRetrievalInput } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import timetableData from '@/data/timetable-data';
import { useEffect, useMemo } from 'react';
import { Separator } from './ui/separator';
import { btechFirstYearData } from '@/data/btech-first-year-data';

const formSchema = z.object({
  name: z.string().optional(),
  batch: z.string().min(1, 'Batch is required.'),
  semester: z.string().min(1, 'Semester is required.'),
  group: z.enum(['Group I', 'Group II']).optional(),
  section: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', '0']).optional(),
  department: z.string().min(1, 'Department is required.'),
  program: z.string().optional(),
  branch: z.string().optional(),
}).refine(data => {
    if (data.batch === 'Others') {
        return !!data.program && !!data.branch && !!data.semester;
    }
    if (data.batch === 'B.Tech 1st Year') {
        return !!data.group && !!data.section && !!data.department;
    }
    return true;
}, {
    message: "Please complete all required fields for the selected batch.",
    path: ['department'] 
});


type FormValues = z.infer<typeof formSchema>;

interface TimetableFormProps {
  onTimetableLoad: (data: TimetableRetrievalOutput | null, values: FormValues | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
}

export function TimetableForm({ onTimetableLoad, setIsLoading, isLoading }: TimetableFormProps) {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      batch: '',
      semester: '',
      group: undefined,
      section: undefined,
      department: '',
      program: '',
      branch: '',
    },
  });

  const selectedBatch = useWatch({ control: form.control, name: 'batch' });
  const selectedDepartment = useWatch({ control: form.control, name: 'department' });
  const selectedProgram = useWatch({ control: form.control, name: 'program' });
  const selectedBranch = useWatch({ control: form.control, name: 'branch' });

  const selectedSemesterBTech = useWatch({ control: form.control, name: 'semester', disabled: selectedBatch !== 'B.Tech 1st Year' });
  const selectedGroup = useWatch({ control: form.control, name: 'group' });

  const {
    batches,
    departments,
    programs,
    branches,
    semestersOthers,
    semestersBTech,
    groups,
    sections
  } = useMemo(() => {
    const batches = Object.keys(timetableData);
    
    if (selectedBatch === 'Others') {
        const departments = Object.keys(timetableData['Others']);
        const yearData = timetableData[selectedBatch as keyof typeof timetableData] as typeof timetableData['Others'];
        const deptData = selectedDepartment ? yearData[selectedDepartment as keyof typeof yearData] : null;
        const programs = deptData ? Object.keys(deptData) : [];
        const programData = selectedProgram && deptData ? deptData[selectedProgram as keyof typeof deptData] : null;
        const branches = programData ? Object.keys(programData) : [];
        const branchData = selectedBranch && programData ? programData[selectedBranch.toLowerCase() as keyof typeof programData] : null;
        const semestersOthers = branchData ? Object.keys(branchData) : [];
        return { batches, departments, programs, branches, semestersOthers, semestersBTech: [], groups: [], sections: [] };
    }
    
    if (selectedBatch === 'B.Tech 1st Year') {
        const yearData = btechFirstYearData;
        const semestersBTech = yearData ? Object.keys(yearData).filter(k => k.startsWith("Semester")) : [];
        const semesterData = selectedSemesterBTech ? yearData[selectedSemesterBTech as keyof typeof yearData] : null;
        const groups = semesterData ? Object.keys(semesterData) : [];
        const groupData = semesterData && selectedGroup ? semesterData[selectedGroup as keyof typeof semesterData] : null;
        const sections = groupData ? Object.keys(groupData.timetableTemplate) : [];
        const departmentsForBTech = groupData ? Object.keys(groupData.departmentCourses) : [];
        return { batches, departments: departmentsForBTech, programs: [], branches: [], semestersOthers: [], semestersBTech, groups, sections };
    }

    return { batches, departments: [], programs: [], branches: [], semestersOthers: [], semestersBTech: [], groups: [], sections: [] };
  }, [selectedBatch, selectedDepartment, selectedProgram, selectedBranch, selectedSemesterBTech, selectedGroup]);

  useEffect(() => {
    form.reset({
        name: form.getValues('name'),
        batch: selectedBatch,
        semester: '',
        group: undefined,
        section: undefined,
        department: '',
        program: '',
        branch: '',
    });
  }, [selectedBatch, form]);

  useEffect(() => {
    if (selectedBatch === 'Others') {
      form.resetField('program', { defaultValue: '' });
      form.resetField('branch', { defaultValue: '' });
      form.resetField('semester', { defaultValue: '' });
    }
  }, [selectedDepartment, form, selectedBatch]);

  useEffect(() => {
    if (selectedBatch === 'Others') {
      form.resetField('branch', { defaultValue: '' });
      form.resetField('semester', { defaultValue: '' });
    }
  }, [selectedProgram, form, selectedBatch]);

  useEffect(() => {
    if (selectedBatch === 'Others') {
      form.resetField('semester', { defaultValue: '' });
    }
  }, [selectedBranch, form, selectedBatch]);
  
  useEffect(() => {
    if(selectedBatch === 'B.Tech 1st Year') {
        form.resetField('group', { defaultValue: undefined });
    }
  }, [selectedSemesterBTech, form, selectedBatch]);
  
  useEffect(() => {
     if(selectedBatch === 'B.Tech 1st Year') {
        form.resetField('section', { defaultValue: undefined });
        form.resetField('department', { defaultValue: '' });
     }
  }, [selectedGroup, form, selectedBatch]);

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    onTimetableLoad(null, null);
    const result = await getTimetableAction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      onTimetableLoad(result.data, values);

      if (values.batch === 'B.Tech 1st Year' && 
          ['BS MS Chemical Science', 'BS MS Physical Science', 'Engineering Physics'].includes(values.department)) {
          toast({
              variant: 'destructive',
              title: 'Timetable Alert',
              description: 'Your ESC1 timetable might be different from what is shown. Please check MIS or the official timetable for confirmation.',
              duration: 10000,
          });
      }

    } else {
      onTimetableLoad(null, null);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unexpected error occurred.',
      });
    }
  }
  
  return (
    <Card className="w-full max-w-2xl glassmorphism shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl md:text-2xl text-balance text-primary">Timely@ISM Timetable Viewer</CardTitle>
        <CardDescription>Enter your details to generate your weekly timetable.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name (Optional)</FormLabel>
                   <FormControl>
                    <Input placeholder="Enter your name for a personalized greeting" {...field} className='glassmorphism' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="batch"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Batch</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} required>
                    <FormControl>
                      <SelectTrigger className="glassmorphism">
                        <SelectValue placeholder="Select a batch" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className='glassmorphism'>
                      {batches.map(batch => <SelectItem key={batch} value={batch}>{batch}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {selectedBatch === 'Others' && (
                <>
                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} required>
                          <FormControl>
                            <SelectTrigger className="glassmorphism"><SelectValue placeholder="Select Department" /></SelectTrigger>
                          </FormControl>
                          <SelectContent className="glassmorphism">
                            {Object.keys(timetableData['Others']).map(dept => <SelectItem key={dept} value={dept}>{dept}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {selectedDepartment && <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="program"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Program</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} required disabled={!programs.length}>
                            <FormControl>
                              <SelectTrigger className="glassmorphism"><SelectValue placeholder="Select Program" /></SelectTrigger>
                            </FormControl>
                            <SelectContent className="glassmorphism">
                              {programs.map(prog => <SelectItem key={prog} value={prog}>{prog}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {selectedProgram && <FormField
                      control={form.control}
                      name="branch"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Branch</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} required disabled={!branches.length}>
                            <FormControl>
                              <SelectTrigger className="glassmorphism"><SelectValue placeholder="Select Branch" /></SelectTrigger>
                            </FormControl>
                            <SelectContent className="glassmorphism">
                              {branches.map(branch => <SelectItem key={branch} value={branch.toUpperCase()}>{branch.toUpperCase()}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />}
                  </div>}
                  {selectedBranch && <FormField
                    control={form.control}
                    name="semester"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Semester</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} required disabled={!semestersOthers.length}>
                          <FormControl>
                            <SelectTrigger className="glassmorphism"><SelectValue placeholder="Select Semester" /></SelectTrigger>
                          </FormControl>
                          <SelectContent className="glassmorphism">
                            {semestersOthers.map(sem => <SelectItem key={sem} value={sem}>{sem}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />}
                </>
            )}

            {selectedBatch && selectedBatch === 'B.Tech 1st Year' && (
                <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="semester"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Semester</FormLabel>
                            <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex items-center gap-4 pt-2"
                            >
                                {semestersBTech.map(sem => (
                                <FormItem key={sem} className="flex items-center space-x-2 space-y-0">
                                    <FormControl>
                                    <RadioGroupItem value={sem} />
                                    </FormControl>
                                    <FormLabel className="font-normal">{sem}</FormLabel>
                                </FormItem>
                                ))}
                            </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                {selectedSemesterBTech && groups.length > 0 && (
                    <>
                    <Separator className='bg-white/20'/>
                    <FormField
                        control={form.control}
                        name="group"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Group</FormLabel>
                            <FormDescription>Select your assigned group.</FormDescription>
                            <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2"
                            >
                                {groups.map(group => (
                                <FormItem key={group}>
                                    <FormControl>
                                    <RadioGroupItem value={group} className="peer sr-only" />
                                    </FormControl>
                                    <FormLabel className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary peer-data-[state=checked]:bg-primary/20 peer-data-[state=checked]:shadow-md">
                                        {group}
                                    </FormLabel>
                                </FormItem>
                                ))}
                            </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    </>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedGroup && sections.length > 0 && (
                <FormField
                    control={form.control}
                    name="section"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Section</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} required>
                        <FormControl>
                            <SelectTrigger className="glassmorphism">
                            <SelectValue placeholder="Select a section" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent className='glassmorphism'>
                            {sections.map(sec => <SelectItem key={sec} value={sec}>{sec}</SelectItem>)}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                )}

                {selectedGroup && departments.length > 0 && (
                <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} required>
                        <FormControl>
                            <SelectTrigger className="glassmorphism">
                            <SelectValue placeholder="Select a department" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent className='glassmorphism'>
                            {departments.map((dept) => (
                            <SelectItem key={dept} value={dept}>
                                {dept}
                            </SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                )}
                </div>
                </>
            )}
            
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg" disabled={isLoading || !form.formState.isValid}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Get Timetable'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
