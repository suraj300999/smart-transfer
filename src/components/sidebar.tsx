'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { logout } from '@/lib/actions';
import { LayoutDashboard, FileText, User, LogOut, Mountain } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/applications', label: 'Incoming Applications', icon: FileText },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-card p-4 text-card-foreground md:flex">
      <div className="flex items-center gap-2 pb-4 mb-4 border-b">
        <Mountain className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold tracking-tight">VAST Navigator</h1>
      </div>
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted',
              (pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))) && 'bg-muted text-primary'
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
         <div className="flex items-center gap-3 p-3 border-t">
            <div className="rounded-full h-8 w-8 bg-muted flex items-center justify-center">
                <User className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
                <p className="text-sm font-medium">Admin User</p>
                <form action={logout} className="w-full">
                  <button type="submit" className="text-xs text-muted-foreground hover:text-primary">Logout</button>
                </form>
            </div>
        </div>
      </div>
    </aside>
  );
}
