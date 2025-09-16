import { ThemedLoginPage } from '@/components/themed-login-page';
import themes from '@/lib/themes.json';

export default function LyonLoginPage() {
  return <ThemedLoginPage theme={themes.lyon} />;
}
