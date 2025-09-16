export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-cover bg-center blur-sm"
        style={{ backgroundImage: "url('https://picsum.photos/seed/loginbg/1200/800')" }}
        data-ai-hint="abstract blue"
      ></div>
      <div className="absolute inset-0 bg-primary/40"></div>
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>
    </main>
  );
}
