import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary/5">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="https://www.totalom.com/assets/tom-high-resolution-logo-transparent_1753645116528-BmjUKpyT.png" alt="TOM Logo" width={40} height={40} />
              <div className="font-headline text-lg font-bold">
                <div>Total Outsource</div>
                <div>Management</div>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering the next generation of tech leaders.
            </p>
             <div className="flex gap-4 mt-4">
              <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
            </div>
          </div>
          <div className="lg:col-span-3">
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/" className="text-muted-foreground hover:text-primary">Home</Link></li>
                    <li><Link href="/services" className="text-muted-foreground hover:text-primary">Services</Link></li>
                    <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                    <li><Link href="/career" className="text-muted-foreground hover:text-primary">Career</Link></li>
                    <li><Link href="/course" className="text-muted-foreground hover:text-primary">Courses</Link></li>
                    <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                    <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-headline font-semibold mb-4">References</h4>
                    <ul className="space-y-2 text-sm">
                    <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms and condition</Link></li>
                    <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                    <li><Link href="/cookies" className="text-muted-foreground hover:text-primary">Cookies policy</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-headline font-semibold mb-4">Contact</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>totalom.ind@gmail.com</li>
                    <li>098844 11456</li>
                    <li>F2, ENPEE Arcade, 1, Medical College Rd, Thanjavur, Tamil Nadu 613004</li>
                    </ul>
                </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <h4 className="font-headline font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Stay updated with our latest news and offers.</p>
            <form className="flex flex-col gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-grow" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex justify-center items-center">
          <p className="text-sm text-muted-foreground text-center">&copy; {new Date().getFullYear()} Total Outsource Management. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
