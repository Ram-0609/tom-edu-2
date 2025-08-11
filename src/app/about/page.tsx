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
                src="data:image/jpeg;base64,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" 
                alt="Our Mission" 
                fill 
                className="rounded-lg shadow-xl object-cover"
                data-ai-hint="innovation vision"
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
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29tcHV0ZXIlMjB0cmFpbmluZ3xlbnwwfHwwfHx8MA%3D%3D" 
                alt="Coaching Services" 
                fill
                className="rounded-lg shadow-xl object-cover"
                data-ai-hint="computer training"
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
