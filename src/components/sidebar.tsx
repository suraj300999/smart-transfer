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
  Menu
} from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/applications', label: 'Incoming Applications', icon: FileText },
  { href: '/mapped-applications', label: 'Mapped Applications', icon: Map },
  { href: '/registrar-review', label: 'Registrar Review', icon: ClipboardList },
  { href: '/faculty-review', label: "Faculty's Review", icon: Users },
  { href: '/finalized-applications', label: 'Finalized Applications', icon: CheckSquare },
  { href: '/waitlist', label: 'Waitlist', icon: Clock },
  { href: '/denied', label: 'Denied', icon: Ban },
];

function SidebarContent() {
  const pathname = usePathname();
  return (
    <>
      <div className="flex items-center gap-2 pb-4 mb-4 border-b">
        <BookOpen className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-primary">LYON COLLEGE</h1>
      </div>

      <Collapsible defaultOpen={true} className="mb-4">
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
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted',
                    (pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))) && 'bg-primary/10 text-primary border-l-4 border-orange-500 font-semibold'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                </Link>
                ))}
            </nav>
        </CollapsibleContent>
      </Collapsible>
      
      <div className="mt-auto">
         <p className="text-xs text-muted-foreground text-center">
            Copyright &copy; {new Date().getFullYear()} Virtue Analytics Inc.
            <br />
            All Rights Reserved.
         </p>
      </div>
    </>
  )
}

export function AppSidebar() {
  return (
    <aside className="hidden w-64 flex-col border-r bg-card p-4 text-card-foreground md:flex">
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
      <SheetContent side="left" className="w-64 p-4 flex flex-col">
        <SidebarContent />
      </SheetContent>
    </Sheet>
  )
}
