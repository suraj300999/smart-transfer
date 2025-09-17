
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
    <div className="flex min-h-screen w-full bg-muted/40">
      <AppSidebar counts={applicationCounts} />
      <div className="flex flex-col flex-1">
         <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <MobileSidebar counts={applicationCounts} />
            <div className="hidden md:block">
                <LyonLogo className="h-10 w-auto" />
            </div>
            <div className="ml-auto">
              <UserNav />
            </div>
         </header>
         <main className="flex-1 p-6 sm:p-8">
            {children}
         </main>
      </div>
    </div>
  );
}
