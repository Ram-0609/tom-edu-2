'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { services, courses, whyChooseUs, blogPosts } from '@/lib/constants';
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

const CourseCarousel3D = () => {
  const [activeIndex, setActiveIndex] = useState(Math.floor(courses.length / 2));
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % courses.length);
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + courses.length) % courses.length);
  };
  
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center perspective-1000">
      <div className="absolute w-full h-full transform-style-3d" ref={carouselRef}>
        {courses.map((course, index) => {
          const offset = index - activeIndex;
          const isVisible = Math.abs(offset) <= 2;
          
          const getTransform = () => {
            if (offset === 0) {
              return 'translateX(0) translateZ(0) rotateY(0deg) scale(1)';
            }
            const sign = Math.sign(offset);
            const distance = Math.abs(offset);
            const translateX = sign * (150 + (distance - 1) * 100);
            const translateZ = -150 * distance;
            const rotateY = -sign * 45;
            const scale = 1 - distance * 0.15;
            return `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
          };
          
          const getOpacity = () => (offset === 0 ? 1 : (isVisible ? 0.7 : 0));
          const getZIndex = () => courses.length - Math.abs(offset);

          return (
            <div
              key={course.name}
              className="absolute w-[320px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ease-in-out backface-hidden"
              style={{
                transform: getTransform(),
                opacity: getOpacity(),
                zIndex: getZIndex(),
                visibility: isVisible ? 'visible' : 'hidden',
              }}
            >
              <Card className="h-full w-full flex flex-col shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="font-headline text-xl text-center">{course.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col items-center justify-center text-center">
                  <GraduationCap className="w-16 h-16 text-primary mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">{course.about}</p>
                  <Button asChild>
                    <Link href="/course">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
      <Button variant="outline" size="icon" onClick={handlePrev} className="absolute left-4 z-20 bg-background/50 hover:bg-background/80">
        <ChevronLeft />
      </Button>
      <Button variant="outline" size="icon" onClick={handleNext} className="absolute right-4 z-20 bg-background/50 hover:bg-background/80">
        <ChevronRight />
      </Button>
    </div>
  );
};


export default function Home() {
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
          <source src="https://video-previews.elements.envatousercontent.com/430c5bb2-553a-4cac-bdf8-c5011c15a352/watermarked_preview/watermarked_preview.mp4" type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-white md:text-6xl">
            Unlock Your Potential with TOM Education Hub
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Your gateway to mastering the latest technologies and advancing your career.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors text-lg px-8 py-6">
              <Link href="/course">Explore Courses</Link>
            </Button>
            <Button asChild size="lg" className="bg-transparent border border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground transition-colors text-lg px-8 py-6">
              <Link href="/contact">Get a Quote</Link>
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
            {services.map((service) => (
              <Card key={service.title} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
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
            <CourseCarousel3D />
          </div>
        </div>
      </section>

      <section id="why-choose-us" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-center">
            Why Choose Us
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">{whyChooseUs.mission.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{whyChooseUs.mission.content}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">{whyChooseUs.support.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{whyChooseUs.support.content}</p>
              </CardContent>
            </Card>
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
            {blogPosts.slice(0, 3).map((post) => (
              <Card key={post.title} className="overflow-hidden group">
                <Link href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, '-')}`}>
                  <div className="overflow-hidden">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={post.imageHint}
                    />
                  </div>
                </Link>
                <CardContent className="p-6">
                  <h3 className="font-headline text-lg font-semibold mb-2">
                     <Link href={`/blog/${post.title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, '-')}`} className="hover:text-primary transition-colors">{post.title}</Link>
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
