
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

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
};

const navItems: NavItem[] = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/applications', label: 'Incoming Applications', icon: Network },
  { href: '/mapped-applications', label: 'Mapped Applications', icon: Map },
  { href: '/registrar-review', label: 'Registrar Review', icon: MonitorDot },
  { href: '/faculty-review', label: "Faculty's Review", icon: ClipboardList },
  { href: '/finalized-applications', label: 'Finalized Applications', icon: Users },
  { href: '/waitlist', label: 'Waitlist', icon: GraduationCap },
  { href: '/denied', label: 'Denied', icon: Ban },
];

type SidebarContentProps = {
  counts: Record<string, number>;
};

function SidebarContent({ counts }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <>
      <div className="flex h-20 items-center justify-center bg-card">
        <LyonLogo className="h-12 w-auto" />
      </div>

      <Collapsible defaultOpen={true} className="border-t">
        <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between rounded-none px-4 py-2 text-left text-lg font-bold text-accent hover:bg-primary/90 hover:text-accent bg-primary">
                VAST
                <ChevronDown className="h-5 w-5 text-accent" />
            </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
            <nav className="flex flex-1 flex-col">
                {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center justify-between gap-3 border-b px-4 py-3 text-muted-foreground transition-all hover:text-primary',
                     pathname === item.href && 'border-l-4 border-primary bg-primary/10 font-semibold text-primary'
                    )}
                >
                    <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5" />
                        <span className="flex-1 whitespace-nowrap">{item.label}</span>
                    </div>
                    {item.label in counts && counts[item.label] > 0 && (
                        <Badge variant="secondary" className="px-2 py-0.5 text-xs font-semibold">
                            {counts[item.label]}
                        </Badge>
                    )}
                </Link>
                ))}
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

type SidebarProps = {
  counts: Record<string, number>;
};

export function AppSidebar({ counts }: SidebarProps) {
  return (
    <aside className="hidden w-72 flex-col bg-card text-card-foreground md:flex">
      <SidebarContent counts={counts} />
    </aside>
  );
}

export function MobileSidebar({ counts }: SidebarProps) {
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
        <SidebarContent counts={counts} />
      </SheetContent>
    </Sheet>
  )
}
