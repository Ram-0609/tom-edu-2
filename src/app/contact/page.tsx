
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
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
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            We're here to help. Whether you have a question about our courses or need a quote for a project, feel free to reach out.
          </p>
        </div>
      </section>

      <section id="quote" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><MapPin/> Our Office</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>F2, ENPEE Arcade, 1, Medical College Rd, Eswari Nagar, Sundram Nagar, Thanjavur, Tamil Nadu 613004</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><Phone/> Phone</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>098844 11456</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2"><Mail/> Email</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>totalom.ind@gmail.com</p>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input placeholder="Your Name" />
                      <Input type="email" placeholder="Your Email" />
                    </div>
                    <Input placeholder="Subject" />
                    <Textarea placeholder="Your Message" rows={6} />
                    <Button type="submit" className="w-full">Send Message</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full h-[400px] bg-muted">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.589839176313!2d79.11582231474936!3d10.76639799232863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baab8f9e6734c5f%3A0x86533ab7418815ff!2sENPEE%20Arcade!5e0!3m2!1sen!2sin!4v1678886365412!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Company Location"
        ></iframe>
      </section>
    </>
  );
}
