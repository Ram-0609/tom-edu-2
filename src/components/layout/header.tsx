'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { navLinks, serviceDropdown } from '@/lib/constants';
import { ThemeToggle } from './theme-toggle';

export const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, children, isDropdown = false, ...props }: { href: string; children: React.ReactNode, isDropdown?: boolean, [key: string]: any }) => {
    const isActive = isDropdown ? pathname.startsWith(href) : pathname === href;
    return (
      <Link
        href={href}
        className={cn(
          'transition-colors hover:text-primary',
          isActive ? 'text-primary font-semibold' : 'text-foreground/80'
        )}
        onClick={() => setIsMobileMenuOpen(false)}
        {...props}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 group">
          <Image src="https://www.totalom.com/assets/tom-high-resolution-logo-transparent_1753645116528-BmjUKpyT.png" alt="TOM Logo" width={40} height={40} className="h-10 w-auto"/>
          <div className="font-headline text-base font-bold text-foreground group-hover:text-primary transition-colors whitespace-nowrap hidden lg:block">
            <div>Total Outsource</div>
            <div>Management</div>
          </div>
        </Link>
        
        <nav className="hidden md:flex flex-1 items-center justify-center gap-6 text-sm font-medium">
          {navLinks.map((link) =>
            link.href === '/services' ? (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger className={cn('flex items-center gap-1 transition-colors hover:text-primary outline-none',
                  pathname.startsWith(link.href) ? 'text-primary font-semibold' : 'text-foreground/80')}>
                  {link.name}
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {serviceDropdown.map((group, index) => (
                    <div key={group.heading}>
                      {index > 0 && <DropdownMenuSeparator />}
                      <DropdownMenuLabel>{group.heading}</DropdownMenuLabel>
                      {group.links.map((item) => (
                        <DropdownMenuItem key={item.name} asChild>
                          <Link href={item.href}>{item.name}</Link>
                        </DropdownMenuItem>
                      ))}
                    </div>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <NavLink key={link.name} href={link.href}>
                {link.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Button asChild>
            <Link href="/contact#quote">Get a Quote</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="p-4">
                <div className="flex justify-between items-center mb-6">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                     <Image src="https://www.totalom.com/assets/tom-high-resolution-logo-transparent_1753645116528-BmjUKpyT.png" alt="TOM Logo" width={32} height={32} />
                     <span className="font-headline text-lg font-bold">TOM</span>
                   </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <NavLink key={link.name} href={link.href}>
                      {link.name}
                    </NavLink>
                  ))}
                   <div className="flex items-center gap-4">
                    <ThemeToggle />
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
