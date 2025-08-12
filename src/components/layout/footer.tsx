
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="https://i.postimg.cc/WpCDksX3/TOM-Logo-modified.png" alt="TOM Logo" width={40} height={40} />
              <div className="font-headline text-lg font-bold">
                <div>Total Outsource</div>
                <div>Management</div>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Empowering the next generation of tech leaders.
            </p>
             <div className="flex gap-4 mt-4">
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground">
                <Image src="https://i.postimg.cc/F1tK1t2z/social-media.png" alt="Twitter Logo" width={20} height={20} className="filter invert opacity-80 group-hover:opacity-100 transition-opacity"/>
              </Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group"><Facebook className="h-5 w-5 text-primary-foreground/80 group-hover:text-primary-foreground transition-colors" /></Link>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group"><Linkedin className="h-5 w-5 text-primary-foreground/80 group-hover:text-primary-foreground transition-colors" /></Link>
            </div>
          </div>
          <div className="lg:col-span-3">
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground">Home</Link></li>
                    <li><Link href="/services" className="text-primary-foreground/80 hover:text-primary-foreground">Services</Link></li>
                    <li><Link href="/about" className="text-primary-foreground/80 hover:text-primary-foreground">About Us</Link></li>
                    <li><Link href="/career" className="text-primary-foreground/80 hover:text-primary-foreground">Career</Link></li>
                    <li><Link href="/course" className="text-primary-foreground/80 hover:text-primary-foreground">Courses</Link></li>
                    <li><Link href="/blog" className="text-primary-foreground/80 hover:text-primary-foreground">Blog</Link></li>
                    <li><Link href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-headline font-semibold mb-4">References</h4>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/terms" className="text-primary-foreground/80 hover:text-primary-foreground">Terms and condition</Link></li>
                    <li><Link href="/privacy" className="text-primary-foreground/80 hover:text-primary-foreground">Privacy Policy</Link></li>
                    <li><Link href="/cookies" className="text-primary-foreground/80 hover:text-primary-foreground">Cookies Policy</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-headline font-semibold mb-4">Contact</h4>
                    <ul className="space-y-2 text-sm text-primary-foreground/80">
                    <li>totalom.ind@gmail.com</li>
                    <li>098844 11456</li>
                    <li>F2, ENPEE Arcade, 1, Medical College Rd, Thanjavur, Tamil Nadu 613004</li>
                    </ul>
                </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <h4 className="font-headline font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">Stay updated with our latest news and offers.</p>
            <form className="flex flex-col gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-grow bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60" />
              <Button type="submit" variant="secondary">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-primary-foreground/20 pt-8 flex justify-center items-center">
          <p className="text-sm text-primary-foreground/80 text-center">&copy; {new Date().getFullYear()} Total Outsource Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
