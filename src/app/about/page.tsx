
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { aboutUs } from '@/lib/constants';
import { CheckCircle, Target, Trophy } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <section 
        className="relative py-20 text-center text-white"
        style={{
          backgroundImage: `url('https://i.pinimg.com/736x/14/a8/b7/14a8b7a3c652c428eb96278e434f1adb.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            About TOM Education Hub
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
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
                src="https://t3.ftcdn.net/jpg/03/04/26/00/360_F_304260079_AwyXBUBSjjReWi8QBd7twbQyzpDsurUv.jpg" 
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
