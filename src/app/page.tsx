
import { redirect } from 'next/navigation';

export default function RootPage() {
  // The root page should redirect to the main application dashboard or login page.
  redirect('/lyon/login');
}
