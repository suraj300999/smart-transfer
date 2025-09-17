
import { ThemedLoginPage } from '@/components/pages/themed-login-page';
import themes from '@/lib/themes.json';
import { notFound } from 'next/navigation';

type LoginPageProps = {
  params: {
    org: string;
  };
};

// This is a list of valid organizations from your themes.json
const VALID_ORGS = Object.keys(themes) as (keyof typeof themes)[];

export default function LoginPage({ params }: LoginPageProps) {
  const { org } = params;

  // If the org from the URL isn't in our list of themes, show a 404 page.
  if (!VALID_ORGS.includes(org as any)) {
    notFound();
  }
  
  const theme = themes[org as keyof typeof themes];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-muted/20">
      <ThemedLoginPage theme={theme} />
    </main>
  );
}

// This function tells Next.js which organization pages to pre-build.
export function generateStaticParams() {
  return VALID_ORGS.map((org) => ({
    org,
  }));
}
