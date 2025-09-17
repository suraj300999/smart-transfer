
import { redirect } from 'next/navigation';

export default function RootPage() {
  // Redirect to the default login page
  redirect('/lyon/login');
}
