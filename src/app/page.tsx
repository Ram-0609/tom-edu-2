'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { services, courses, whyChooseUs, blogPosts } from '@/lib/constants';
import { ArrowRight, GraduationCap } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const CourseCarousel = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 1500, stopOnInteraction: false, playOnInit: true, direction: 'ltr' })
  );

  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      plugins={[plugin.current]}
      className="w-full"
    >
      <CarouselContent>
        {courses.map((course, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1 h-full">
              <Card className="h-full flex flex-col bg-card/80 backdrop-blur-sm border-primary/20 overflow-hidden">
                <CardHeader className='p-0'>
                  <div className="relative aspect-video w-full">
                    <Image 
                      src={course.imageUrl} 
                      alt={course.name}
                      layout="fill"
                      objectFit="cover"
                      className="group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={course.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col items-center justify-center text-center p-6">
                  <CardTitle className="font-headline text-xl text-center h-12 flex items-center justify-center">
                    {course.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mb-4 h-24 overflow-hidden mt-2">
                    {course.about}
                  </p>
                  <Button asChild>
                    <Link href="/course">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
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
              className="border-white text-white bg-primary hover:bg-primary/90 transition-colors text-lg px-8 py-6"
            >
              <Link href="/course">Explore Courses</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground transition-colors text-lg px-8 py-6"
            >
              <Link href="/contact#quote">Get a Quote</Link>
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
                key={service.title}
                className="text-center hover:shadow-lg transition-shadow"
              >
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
            <CourseCarousel />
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
                <CardTitle className="font-headline">
                  {whyChooseUs.mission.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {whyChooseUs.mission.content}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
                  {whyChooseUs.support.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {whyChooseUs.support.content}
                </p>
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
            {blogPosts.slice(0, 3).map(post => (
              <Card key={post.title} className="overflow-hidden group">
                <Link href={`/blog/${post.slug}`}>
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
