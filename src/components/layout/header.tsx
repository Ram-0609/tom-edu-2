
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { navLinks } from '@/lib/constants';
import { ServicesDropdown } from './services-dropdown';

export const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, children, isDropdown = false, ...props }: { href: string; children: React.ReactNode, isDropdown?: boolean, [key: string]: any }) => {
    const isActive = isDropdown ? pathname.startsWith(href) : pathname === href;
    return (
      <Link
        href={href}
        className={cn(
          'transition-colors hover:text-primary-foreground/80',
          isActive ? 'text-primary-foreground font-semibold' : 'text-primary-foreground/80'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
        {...props}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-primary">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <Image src="https://i.postimg.cc/WpCDksX3/TOM-Logo-modified.png" alt="TOM Logo" width={40} height={40} className="h-10 w-auto"/>
          <div className="font-headline text-base font-bold text-primary-foreground transition-colors whitespace-nowrap hidden lg:block">
            <div>Total Outsource</div>
            <div>Management</div>
          </div>
        </Link>
        
        <nav className="hidden md:flex flex-1 items-center justify-center gap-6 text-sm font-medium">
          {navLinks.map((link) =>
            link.href === '/services' ? (
              <ServicesDropdown key={link.name} />
            ) : (
              <NavLink key={link.name} href={link.href}>
                {link.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button asChild variant="secondary" className="relative overflow-hidden group">
            <Link href="/contact#quote">
                <span className="absolute inset-0 w-full h-full bg-secondary -translate-x-full transition-transform duration-500 ease-in-out group-hover:translate-x-0"></span>
                <span className="absolute inset-0 w-full h-full bg-white/30 -translate-x-full transition-transform duration-700 ease-in-out delay-150 group-hover:translate-x-0"></span>
                <span className="relative z-10">Get a Quote</span>
            </Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="p-4">
                <div className="flex justify-between items-center mb-6">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                     <Image src="https://i.postimg.cc/WpCDksX3/TOM-Logo-modified.png" alt="TOM Logo" width={32} height={32} />
                     <span className="font-headline text-lg font-bold">TOM</span>
                   </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={cn(
                        'transition-colors hover:text-primary',
                        pathname === link.href ? 'text-primary font-semibold' : 'text-foreground/80'
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                   <div className="flex items-center gap-4 mt-4">
                    <Button asChild className="flex-grow">
                      <Link href="/contact#quote" onClick={() => setIsMobileMenuOpen(false)}>Get a Quote</Link>
                    </Button>
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
