
'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getCourses } from '@/lib/firestore';
import type { Course as CourseType } from '@/app/admin/courses/course-form';
import { BookOpen, Calendar, Clock, List, Star, Target, User, Mail, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CourseRegistrationForm = ({ course, onFormSubmit }: { course: CourseType; onFormSubmit: (values: any) => void }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    onFormSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Full Name</Label>
        <div className="relative mt-1">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="name" name="name" placeholder="Your Name" required className="pl-8" />
        </div>
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <div className="relative mt-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="email" name="email" type="email" placeholder="Your Email" required className="pl-8" />
        </div>
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <div className="relative mt-1">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="phone" name="phone" type="tel" placeholder="Your Phone Number" required className="pl-8" />
        </div>
      </div>
      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
        Register Now
      </Button>
    </form>
  );
};


export default function CoursePage() {
  const [courses, setCourses] = useState<CourseType[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<CourseType | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCourses = async () => {
        const fetchedCourses = await getCourses();
        setCourses(fetchedCourses);
    };
    fetchCourses();
  }, []);

  const handleFormSubmit = (values: any) => {
    toast({
      title: "Registration successful!",
      description: `Thank you ${values.name}, you've been registered for ${selectedCourse?.name}.`,
    });
    setSelectedCourse(null);
  };


  return (
    <>
      <section 
        className="relative py-20 text-center text-white"
        style={{
          backgroundImage: `url('https://t3.ftcdn.net/jpg/02/13/59/40/360_F_213594025_gAzvAKRuB2uYrfBc88HhwSZBb1M4eWWA.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Courses
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            Explore our wide range of courses designed to equip you with the skills for tomorrow's tech landscape.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <Card key={course.name} className="flex flex-col hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="font-headline">{course.name}</CardTitle>
                  <CardDescription className="flex items-center gap-4 pt-2">
                    <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {course.type}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {course.duration}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{course.about}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Dialog onOpenChange={(open) => !open && setSelectedCourse(null)}>
                    <DialogTrigger asChild>
                      <Button className="w-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 hover:-translate-y-1" onClick={() => setSelectedCourse(course)}>
                        View Details & Apply
                      </Button>
                    </DialogTrigger>
                    {selectedCourse?.name === course.name && (
                       <DialogContent className="max-w-4xl h-[90vh]">
                          <DialogHeader>
                            <DialogTitle className="font-headline text-2xl">{selectedCourse.name}</DialogTitle>
                          </DialogHeader>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-y-auto pr-4">
                            <div className="md:col-span-2">
                              <Tabs defaultValue="modules" className="w-full">
                                <TabsList>
                                  <TabsTrigger value="modules"><List className="mr-2 h-4 w-4"/>Course Modules</TabsTrigger>
                                  <TabsTrigger value="highlights"><Star className="mr-2 h-4 w-4"/>Highlights</TabsTrigger>
                                  <TabsTrigger value="features"><Target className="mr-2 h-4 w-4"/>Key Features</TabsTrigger>
                                </TabsList>
                                <TabsContent value="modules" className="mt-4">
                                  <ul className="list-disc list-inside space-y-2">
                                    {selectedCourse.modules.map(m => <li key={m}>{m}</li>)}
                                  </ul>
                                </TabsContent>
                                <TabsContent value="highlights" className="mt-4">
                                  <ul className="list-disc list-inside space-y-2">
                                    {selectedCourse.highlights.map(h => <li key={h}>{h}</li>)}
                                  </ul>
                                </TabsContent>
                                <TabsContent value="features" className="mt-4">
                                   <ul className="list-disc list-inside space-y-2">
                                    {selectedCourse.keyFeatures.map(f => <li key={f}>{f}</li>)}
                                  </ul>
                                </TabsContent>
                              </Tabs>
                              <div className="mt-6">
                                <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2"><BookOpen/>What You Will Learn</h3>
                                <ul className="list-disc list-inside space-y-2">
                                    {selectedCourse.whatYouWillLearn.map(l => <li key={l}>{l}</li>)}
                                </ul>
                              </div>
                            </div>
                            <div className="md:col-span-1">
                              <Card>
                                <CardHeader>
                                  <CardTitle className="font-headline text-lg">Student Registration</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <CourseRegistrationForm course={selectedCourse} onFormSubmit={handleFormSubmit} />
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                       </DialogContent>
                    )}
                  </Dialog>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
