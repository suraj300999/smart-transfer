import { ThemedLoginPage } from '@/components/pages/themed-login-page';
import themes from '@/lib/themes.json';
import { notFound } from 'next/navigation';

type ThemeName = keyof typeof themes;

export default function DynamicThemedLoginPage({ params }: { params: { theme: string } }) {
  const themeName = params.theme as ThemeName;
  const theme = themes[themeName];

  if (!theme) {
    notFound();
  }

  return <ThemedLoginPage theme={theme} />;
}
