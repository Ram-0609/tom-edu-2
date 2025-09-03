
import { getBlogPost, getBlogPosts } from '@/lib/firestore';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, User } from 'lucide-react';
import React from 'react';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <section className="relative py-20 md:py-32 bg-primary/10">
        <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl mx-auto">{post.title}</h1>
            <div className="mt-6 flex justify-center items-center gap-6 text-foreground/80">
                <div className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <span>{post.date}</span>
                </div>
            </div>
        </div>
      </section>

      <article className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-[16/9] w-full mb-12 rounded-lg overflow-hidden shadow-xl">
              <Image 
                src={post.imageUrl} 
                alt={post.title} 
                fill
                className="object-cover"
                data-ai-hint={post.imageHint}
              />
            </div>
            <div 
              className="prose prose-lg max-w-none prose-headings:font-headline prose-p:font-body dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </article>
    </>
  );
}
