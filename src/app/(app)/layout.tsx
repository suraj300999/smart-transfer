
import { AppSidebar, MobileSidebar } from '@/components/pages/sidebar';
import { UserCircle } from 'lucide-react';
import { getApplications } from '@/lib/data';
import type { ApplicationStatus } from '@/lib/definitions';
import { logout } from '@/lib/actions';
import { Button } from '@/components/ui/button';

type StatusCounts = Record<ApplicationStatus, number>;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const applications = getApplications();
  const counts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {} as Partial<StatusCounts>) as StatusCounts;
  
  const navCounts = {
    'Incoming Applications': counts['Pending'] || 0,
    'Mapped Applications': counts['Reviewed'] || 0,
    'Registrar Review': counts['Registrar Review'] || 0,
    "Faculty's Review": counts['Faculty Review'] || 0,
    'Finalized Applications': counts['Approved'] || 0,
    'Waitlist': counts['Waitlisted'] || 0,
    'Denied': counts['Rejected'] || 0,
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <AppSidebar counts={navCounts} />
      <div className="flex flex-col flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6 md:justify-end">
          <MobileSidebar counts={navCounts} />
          <form action={logout}>
            <Button type="submit" variant="ghost" size="icon" aria-label="Logout">
              <UserCircle className="h-8 w-8 text-muted-foreground" />
            </Button>
          </form>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
