import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { aboutUs } from '@/lib/constants';
import { CheckCircle, Target, Trophy } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary/10 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-black md:text-5xl">
            About TOM Education Hub
          </h1>
          <p className="mt-4 text-lg text-black/80 max-w-2xl mx-auto">
            Pioneering excellence in technology training and software development.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight">{aboutUs.visionAndMission.title}</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 p-2 bg-primary/10 rounded-full">
                     <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Vision</h3>
                    <p className="text-muted-foreground">{aboutUs.visionAndMission.vision}</p>
                  </div>
                </div>
                 <div className="flex items-start gap-4">
                   <div className="mt-1 p-2 bg-primary/10 rounded-full">
                    <CheckCircle className="h-6 w-6 text-primary" />
                   </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Mission</h3>
                    <p className="text-muted-foreground">{aboutUs.visionAndMission.mission}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 w-full">
              <Image 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNvbGxhYm9yYXRpb258ZW58MHx8fHwxNzU0MzgzNjIxfDA&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Our Mission" 
                layout="fill" 
                objectFit="cover" 
                className="rounded-lg shadow-xl"
                data-ai-hint="students collaboration"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div className="relative h-96 w-full">
              <Image 
                src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb2FjaGluZyUyMHNlcnZpY2VzfGVufDB8fHx8MTc1NDM4NjExOHww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Coaching Services" 
                layout="fill" 
                objectFit="cover" 
                className="rounded-lg shadow-xl"
                data-ai-hint="coaching services"
                />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Trophy className="h-10 w-10 text-primary" />
                <h2 className="font-headline text-3xl font-bold tracking-tight">{aboutUs.coachingServices.title}</h2>
              </div>
              <p className="text-muted-foreground">{aboutUs.coachingServices.content}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
