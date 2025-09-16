import { AppSidebar } from '@/components/sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-background/95">
        {children}
      </main>
    </div>
  );
}
