
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { whyChooseUs } from '@/lib/constants';
import { ArrowRight, GraduationCap, LifeBuoy } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';
import { getCourses, getServices, getBlogPosts } from '@/lib/firestore';
import type { Course } from '@/app/admin/courses/course-form';
import type { BlogPost } from '@/app/admin/blog/blog-post-form';
import type { ServiceItem } from '@/app/admin/services/service-form';

const CourseCarousel = ({ courses }: { courses: Course[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const scrollTo = useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);

  return (
    <div>
      <Carousel
        setApi={setApi}
        opts={{
          align: 'start',
          loop: true,
        }}
        plugins={[plugin.current]}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        className="w-full"
      >
        <CarouselContent>
          {courses.map((course, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={course.imageUrl}
                      alt={course.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      data-ai-hint={course.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="font-headline text-2xl font-bold text-white">
                      {course.name}
                    </h3>
                    <p className="text-white/80 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-40 overflow-hidden">
                      {course.about}
                    </p>
                    <Button
                      asChild
                      className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      variant="outline"
                    >
                      <Link href="/course">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      </Carousel>
      <div className="py-2 mt-4 flex justify-center items-center gap-2">
        {Array.from({ length: count }).map((_, index) => (
           <button
            key={index}
            className={cn("h-2 w-2 rounded-full transition-colors", current === index + 1 ? 'bg-primary' : 'bg-muted-foreground/50 hover:bg-muted-foreground')}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default function Home() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [services, setServices] = useState<ServiceItem[]>([]);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
        const fetchHomePageData = async () => {
            const fetchedCourses = await getCourses();
            const fetchedServicesCategories = await getServices();
            const fetchedBlogPosts = await getBlogPosts();
            
            // For the homepage, we just need the first 3 services overall.
            const allServiceItems = fetchedServicesCategories.flatMap(cat => cat.items).slice(0, 3);
            const renamedServices = allServiceItems.map(s => ({...s, title: s.name, imageHint: s.imageHint || ''}));

            setCourses(fetchedCourses);
            setServices(renamedServices);
            setBlogPosts(fetchedBlogPosts);
        };
        fetchHomePageData();
    }, []);

  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        >
          <source
            src="https://video-previews.elements.envatousercontent.com/430c5bb2-553a-4cac-bdf8-c5011c15a352/watermarked_preview/watermarked_preview.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-white md:text-6xl">
            Unlock Your Potential with TOM Education Hub
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Your gateway to mastering the latest technologies and advancing your
            career.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-primary transition-colors text-lg px-8 py-6"
            >
              <Link href="/course">Explore Courses</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="relative overflow-hidden group border border-white text-white hover:text-primary transition-colors text-lg px-8 py-6 bg-transparent before:absolute before:inset-0 before:bg-white before:scale-x-0 before:origin-left before:transition-transform before:duration-500 hover:before:scale-x-100"
            >
              <Link href="/contact#quote">
                <span className="relative z-10">Get a Quote</span>
                </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
            Our Core Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            We provide a wide range of services to help you achieve your goals.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map(service => (
               <Card
                key={service.id}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={service.imageUrl}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    data-ai-hint={service.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-headline text-2xl font-bold text-white">
                    {service.name}
                  </h3>
                  <p className="text-white/80 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-40">
                    {service.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
            Featured Courses
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            Kickstart your career with our industry-leading courses.
          </p>
          <div className="mt-12">
            <CourseCarousel courses={courses} />
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
            Why Choose Us
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 [perspective:1000px]">
            {[whyChooseUs.mission, whyChooseUs.support].map((item, index) => (
              <Card key={item.title} className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 [transform-style:preserve-3d] hover:shadow-2xl hover:-translate-y-2 hover:rotate-x-[15deg] hover:rotate-y-[-5deg]">
                 <div className="relative aspect-video w-full">
                    <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        data-ai-hint={item.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                 </div>
                 <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white bg-black/40 group-hover:bg-black/60 transition-colors duration-300 [transform:translateZ(40px)]">
                    <h3 className="font-headline text-2xl font-bold text-white">{index === 0 ? "Our Mission and Our Vision" : item.title}</h3>
                    <p className="mt-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-40 overflow-hidden">
                      {item.content}
                    </p>
                 </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
            From Our Blog
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
            Latest news, articles, and resources from our team of experts.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map(post => (
              <Card key={post.slug} className="overflow-hidden group">
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative w-full aspect-[3/2] overflow-hidden">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={post.imageHint}
                    />
                  </div>
                </Link>
                <CardContent className="p-6">
                  <h3 className="font-headline text-lg font-semibold mb-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    By {post.author} on {post.date}
                  </p>
                  <p className="text-foreground/80">{post.excerpt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild>
              <Link href="/blog">
                View All Posts <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
