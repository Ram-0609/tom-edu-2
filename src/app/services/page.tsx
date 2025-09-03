
'use client';
import { useEffect, useState } from 'react';
import { getServices } from '@/lib/firestore';
import type { ServiceCategory } from '@/app/admin/services/service-form';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
    const [allServices, setAllServices] = useState<ServiceCategory[]>([]);

    useEffect(() => {
        const fetchServices = async () => {
            const services = await getServices();
            setAllServices(services);
        };
        fetchServices();
    }, []);

  return (
    <>
      <section 
        className="relative py-20 text-center text-white"
        style={{
          backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/011/545/805/small_2x/abstract-luxury-glowing-lines-curved-overlapping-on-dark-blue-background-template-premium-award-design-free-vector.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            Delivering innovative solutions to drive your business forward.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {allServices.map((serviceCategory) => (
              <div key={serviceCategory.id} id={serviceCategory.id}>
                <h2 className="font-headline text-3xl font-bold tracking-tight text-center mb-12">
                  {serviceCategory.category}
                </h2>
                <div className={cn(
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
                  serviceCategory.id === 'app-dev' && 'md:grid-cols-3 justify-center'
                  )}>
                  {serviceCategory.items.map((service) => (
                    <Card key={service.id} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                       <CardHeader className="p-0">
                         <div className="relative aspect-video w-full">
                            <Image
                              src={service.imageUrl}
                              alt={service.name}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={service.imageHint}
                            />
                         </div>
                       </CardHeader>
                       <CardContent className="p-6">
                        <h3 className="font-headline text-xl font-semibold mb-2">{service.name}</h3>
                        <p className="text-muted-foreground">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
