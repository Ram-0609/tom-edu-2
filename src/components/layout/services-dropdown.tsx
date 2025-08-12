'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { serviceDropdown } from '@/lib/constants';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const ServicesDropdownComponent = () => {
    const pathname = usePathname();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                'flex items-center gap-1 transition-colors outline-none',
                pathname.startsWith('/services') ? 'text-primary-foreground font-semibold' : 'text-primary-foreground/80 hover:text-primary-foreground'
              )}
            >
              Services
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
    );
};

// This component prevents a hydration error.
export const ServicesDropdown = () => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return <>{isClient ? <ServicesDropdownComponent /> : null}</>;
};
