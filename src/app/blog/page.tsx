
'use client';
import { useState, useEffect } from 'react';
import { getBlogPosts } from '@/lib/firestore';
import type { BlogPost } from '@/app/admin/blog/blog-post-form';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            const posts = await getBlogPosts();
            setBlogPosts(posts);
        };
        fetchPosts();
    }, []);

  return (
    <>
      <section 
        className="relative py-20 text-center text-white"
        style={{
          backgroundImage: `url('https://images.rawpixel.com/image_social_landscape/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zNzgtMDkta255OWZoM2IuanBn.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Our Blog
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            Stay updated with the latest trends in technology, career advice, and insights from our experts.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="p-0">
                  <Link href={`/blog/${post.slug}`} className="block relative aspect-[3/2] w-full">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={post.imageHint}
                    />
                  </Link>
                </CardHeader>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="font-headline text-xl font-semibold mb-2">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    By {post.author} on {post.date}
                  </p>
                  <p className="text-foreground/80 flex-grow">{post.excerpt}</p>
                   <Link href={`/blog/${post.slug}`} className="flex items-center text-primary font-semibold mt-6 group-hover:text-accent transition-colors">
                    Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
