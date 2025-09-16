import { ThemedLoginPage } from '@/components/themed-login-page';
import themes from '@/lib/themes.json';

export default function VirtueLoginPage() {
  return <ThemedLoginPage theme={themes.virtue} />;
}
