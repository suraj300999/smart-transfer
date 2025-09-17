
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Home,
  Map,
  ClipboardList,
  Users,
  Ban,
  ChevronDown,
  Menu,
  GraduationCap,
  Network,
  MonitorDot,
} from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { useState } from 'react';
import { Badge } from '../ui/badge';
import { LyonLogo } from './logos/lyon-logo';
import { Separator } from '../ui/separator';
import { useAppSelector } from '@/lib/redux/hooks';

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  status: 'Pending' | 'Reviewed' | 'Registrar Review' | 'Faculty Review' | 'Approved' | 'Waitlisted' | 'Rejected' | null;
};

const navItems: NavItem[] = [
  { href: '/home', label: 'Home', icon: Home, status: null },
  { href: '/applications', label: 'Incoming Applications', icon: Network, status: 'Pending' },
  { href: '/mapped-applications', label: 'Mapped Applications', icon: Map, status: 'Reviewed' },
  { href: '/registrar-review', label: 'Registrar Review', icon: MonitorDot, status: 'Registrar Review' },
  { href: '/faculty-review', label: "Faculty's Review", icon: ClipboardList, status: 'Faculty Review' },
  { href: '/finalized-applications', label: 'Finalized Applications', icon: Users, status: 'Approved' },
  { href: '/waitlist', label: 'Waitlist', icon: GraduationCap, status: 'Waitlisted' },
  { href: '/denied', label: 'Denied', icon: Ban, status: 'Rejected' },
];

function SidebarContent() {
  const pathname = usePathname();
  const applicationData = useAppSelector((state) => state.applications.data);

  const getCountForStatus = (status: NavItem['status']) => {
    if (!status || !applicationData[status]) {
      return 0;
    }
    return applicationData[status]?.length || 0;
  }

  return (
    <>
      <div className="flex h-16 items-center border-b bg-card px-6 md:hidden">
        <LyonLogo />
      </div>

      <Collapsible defaultOpen={true}>
        <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between rounded-none px-4 py-2 text-left text-lg font-bold text-accent hover:bg-primary/90 hover:text-accent bg-primary">
                VAST
                <ChevronDown className="h-5 w-5 text-accent" />
            </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
            <nav className="flex flex-1 flex-col">
                {navItems.map((item) => {
                    const count = getCountForStatus(item.status);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                            'flex items-center justify-between gap-3 border-b px-4 py-3 text-muted-foreground transition-all hover:text-primary',
                            pathname === item.href && 'border-l-4 border-accent bg-primary/10 font-semibold text-primary'
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className="h-5 w-5" />
                                <span className="flex-1 whitespace-nowrap">{item.label}</span>
                            </div>
                            {count > 0 && (
                                <Badge variant="secondary" className="px-2 py-0.5 text-xs font-semibold">
                                    {count}
                                </Badge>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </CollapsibleContent>
      </Collapsible>
      
      <div className="mt-auto p-4">
         <p className="text-center text-xs text-muted-foreground">
            Copyright &copy; 2025 Virtue Analytics Inc.
            <br />
            All Rights Reserved.
         </p>
      </div>
    </>
  )
}

export function AppSidebar() {
  return (
    <aside className="hidden w-72 flex-col bg-card text-card-foreground md:flex">
      <SidebarContent />
    </aside>
  );
}

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex w-72 flex-col p-0">
        <SidebarContent />
      </SheetContent>
    </Sheet>
  )
}
