
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Home,
  FileText,
  Map,
  ClipboardList,
  Users,
  CheckSquare,
  Clock,
  Ban,
  BookOpen,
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
      <div className="flex items-center gap-2 pb-4">
        <BookOpen className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-primary">LYON COLLEGE</h1>
      </div>
      <Separator />

      <Collapsible defaultOpen={true} className="my-4">
        <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between px-3 py-2 text-left text-lg font-bold bg-primary/10 text-primary hover:bg-primary/20">
                VAST
                <ChevronDown className="h-5 w-5" />
            </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
            <nav className="flex flex-col gap-1 flex-1 mt-2">
                {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted',
                     pathname === item.href && 'bg-primary/10 text-primary border-l-4 border-orange-500 font-semibold'
                    )}
                >
                    <div className="flex items-center gap-3">
                        <item.icon className="h-5 w-5" />
                        {item.label}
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
      
      <div className="mt-auto">
         <p className="text-xs text-muted-foreground text-center">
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
    <aside className="hidden w-72 flex-col border-r bg-card p-4 text-card-foreground md:flex">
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
      <SheetContent side="left" className="w-72 p-4 flex flex-col">
        <SidebarContent counts={counts} />
      </SheetContent>
    </Sheet>
  )
}
