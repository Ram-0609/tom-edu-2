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
                src="https://scontent.fsxv4-1.fna.fbcdn.net/v/t39.30808-6/532331150_122097966266975585_4607702162697453973_n.jpg?stp=dst-jpg_p180x540_tt6&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Sl7gasGvWccQ7kNvwHL-f7f&_nc_oc=AdlmbxQhOlV2-RpIOypkYT8kb4TKVw-bPWfnCG_5tBqQOWJhdQ3609ekj4AOmDlEM5jyGjVDgPWljRCuhCD0TxnD&_nc_zt=23&_nc_ht=scontent.fsxv4-1.fna&_nc_gid=hkVbFhQncpJpM9JSmfGGtg&oh=00_AfXy6ss_OzrO0qByFqN171RH33akL-6Axk5Oo4Uli407ZA&oe=689F47D3" 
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
