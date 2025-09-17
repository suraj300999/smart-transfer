
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { getApplicationCounts } from '@/lib/data';
import { AppSidebar, MobileSidebar } from '@/components/pages/sidebar';
import { UserNav } from '@/components/pages/user-nav';
import { LyonLogo } from '@/components/pages/logos/lyon-logo';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');

  // This layout protects all child routes. If the user is not authenticated,
  // they are redirected to the login page.
  if (!authToken) {
    redirect('/lyon/login');
  }
  
  const applicationCounts = getApplicationCounts();

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-1">
        <AppSidebar counts={applicationCounts} />
        <main className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-end border-b bg-background px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <MobileSidebar counts={applicationCounts} />
            </div>
            <div className="ml-auto">
              <UserNav />
            </div>
          </header>
          <div className="flex-1 p-6 sm:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
