
import { Sidebar, SidebarProvider } from '@/components/ui/sidebar';
import { adminNavLinks } from '@/lib/constants';
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex h-screen">
        <Sidebar>
          <SidebarHeader>
            <h2 className="text-xl font-bold">Admin Panel</h2>
          </SidebarHeader>
           <SidebarMenu>
            {adminNavLinks.map(link => (
              <SidebarMenuItem key={link.name}>
                <Link href={link.href} passHref>
                  <SidebarMenuButton>{link.name}</SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </Sidebar>
        <main className="flex-1 overflow-y-auto p-8 bg-muted/40">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
