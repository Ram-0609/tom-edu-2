'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Building, Clock, FileText, Mail, Phone, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const jobOpenings = [
  {
    title: 'Senior Frontend Developer',
    location: 'Thanjavur, India',
    type: 'Full-time',
  },
  {
    title: 'Lead Mobile App Instructor',
    location: 'Thanjavur',
    type: 'Part-time',
  },
  {
    title: 'Business Development Manager',
    location: 'Thanjavur, India',
    type: 'Full-time',
  },
];

type JobOpening = typeof jobOpenings[0];

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const { toast } = useToast();

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    
    toast({
      title: 'Application Sent!',
      description: `Thank you, ${name}. We've received your application for the ${selectedJob?.title} position.`,
    });
    
    setSelectedJob(null);
  };

  return (
    <>
      <section className="bg-primary/10 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-black md:text-5xl">
            Join Our Team
          </h1>
          <p className="mt-4 text-lg text-black/80 max-w-2xl mx-auto">
            Be a part of a passionate team that's shaping the future of tech education and development.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Why Work at TOM?</h2>
              <p className="text-lg text-muted-foreground">
                At TOM Education Hub, we believe in fostering a culture of innovation, collaboration, and continuous learning. We offer a dynamic work environment where your ideas are valued, and your growth is a priority. Join us to make a real impact.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-primary"/><span>Competitive salary and benefits</span></li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-primary"/><span>Flexible work arrangements</span></li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-primary"/><span>Opportunities for professional development</span></li>
                <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-primary"/><span>A supportive and inclusive team culture</span></li>
              </ul>
            </div>
             <div className="relative h-80 w-full">
                <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c7da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxoYXBweSUyMG9mZmljZSUyMHRlYW18ZW58MHx8fHwxNzU0NDAyNjI4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Team collaboration"
                    layout="fill"
                    objectFit="cover"
                    className="rounded-lg shadow-xl"
                    data-ai-hint="happy office team"
                />
            </div>
          </div>
        </div>
      </section>

      <Dialog onOpenChange={(open) => !open && setSelectedJob(null)}>
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-center mb-12">
              Current Openings
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {jobOpenings.map((job) => (
                <Card key={job.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-headline text-xl font-semibold">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mt-2">
                         <span className="flex items-center gap-1.5"><Building className="h-4 w-4" /> {job.location}</span>
                         <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {job.type}</span>
                      </div>
                    </div>
                    <DialogTrigger asChild>
                      <Button onClick={() => setSelectedJob(job)} className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4 md:mt-0">
                        Apply Now
                      </Button>
                    </DialogTrigger>
                  </CardContent>
                </Card>
              ))}
            </div>
             <p className="text-center text-muted-foreground mt-12">
              Don't see a role that fits? <Link href="/contact" className="text-primary font-semibold hover:underline">Get in touch</Link> and tell us how you can contribute.
            </p>
          </div>
        </section>

        {selectedJob && (
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline">Apply for {selectedJob?.title}</DialogTitle>
              <DialogDescription>
                Fill out the form below to submit your application. We look forward to hearing from you!
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleFormSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="text" id="name" name="name" placeholder="Your Full Name" required className="pl-8" />
                  </div>
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="email">Email</Label>
                   <div className="relative">
                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input type="email" id="email" name="email" placeholder="Your Email Address" required className="pl-8" />
                   </div>
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="phone">Phone</Label>
                   <div className="relative">
                     <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input type="tel" id="phone" name="phone" placeholder="Your Phone Number" required className="pl-8" />
                   </div>
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="resume">Resume/CV</Label>
                   <div className="relative">
                     <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                     <Input id="resume" name="resume" type="file" required className="pl-8 file:text-foreground" />
                   </div>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">Submit Application</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
