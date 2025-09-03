
'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Trash2 } from 'lucide-react';

// Define the shape of a single course
export interface Course {
  name: string;
  type: string;
  duration: string;
  about: string;
  imageUrl: string;
  imageHint?: string;
  modules: string[];
  highlights: string[];
  keyFeatures: string[];
  whatYouWillLearn: string[];
}

const courseSchema = z.object({
  name: z.string().min(1, 'Course name is required'),
  type: z.string().min(1, 'Type is required'),
  duration: z.string().min(1, 'Duration is required'),
  about: z.string().min(1, 'About text is required'),
  imageUrl: z.string().url('Must be a valid URL'),
  imageHint: z.string().optional(),
  modules: z.array(z.string().min(1, 'Module cannot be empty')).min(1, 'At least one module is required'),
  highlights: z.array(z.string().min(1, 'Highlight cannot be empty')).min(1, 'At least one highlight is required'),
  keyFeatures: z.array(z.string().min(1, 'Key feature cannot be empty')).min(1, 'At least one key feature is required'),
  whatYouWillLearn: z.array(z.string().min(1, 'Learning outcome cannot be empty')).min(1, 'At least one learning outcome is required'),
});

const defaultValues: Course = {
  name: '',
  type: '',
  duration: '',
  about: '',
  imageUrl: '',
  imageHint: '',
  modules: [''],
  highlights: [''],
  keyFeatures: [''],
  whatYouWillLearn: [''],
};

interface CourseFormProps {
  course?: Course | null;
  onSubmit: (data: Course) => void;
}

const SectionInput = ({ control, name, label }: { control: any, name: keyof Course, label: string }) => {
    const { fields, append, remove } = useFieldArray({ control, name });
    
    return (
        <div className="space-y-2">
            <FormLabel>{label}</FormLabel>
            {fields.map((field, index) => (
            <div key={field.id} className="flex items-center gap-2">
                <FormField
                control={control}
                name={`${name}.${index}`}
                render={({ field }) => (
                    <Input {...field} placeholder={`${label.slice(0, -1)} ${index + 1}`} />
                )}
                />
                <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
            ))}
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append('')}
            >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add {label.slice(0, -1)}
            </Button>
        </div>
    );
};

export function CourseForm({ course, onSubmit }: CourseFormProps) {
  const form = useForm<Course>({
    resolver: zodResolver(courseSchema),
    defaultValues: course || defaultValues,
  });

  const { control } = form;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-h-[75vh] overflow-y-auto p-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <FormField
                control={control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Course Name</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. Frontend Development" {...field} disabled={!!course} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={control}
                name="type"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Type</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. Online" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={control}
                name="duration"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Duration</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. 12 Weeks" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={control}
                name="about"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>About</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Brief description of the course" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={control}
                name="imageUrl"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                        <Input placeholder="https://example.com/image.jpg" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                 <FormField
                control={control}
                name="imageHint"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Image Hint</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g. frontend code" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <div className="space-y-4">
               <SectionInput control={control} name="modules" label="Modules" />
               <SectionInput control={control} name="highlights" label="Highlights" />
               <SectionInput control={control} name="keyFeatures" label="Key Features" />
               <SectionInput control={control} name="whatYouWillLearn" label="What You Will Learn" />
            </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Form>
  );
}
