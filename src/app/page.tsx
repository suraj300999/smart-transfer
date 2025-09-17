
import { redirect } from 'next/navigation';

export default function RootPage() {
  // The root page should redirect to the main application dashboard or login page.
  // In this case, we'll redirect to the main applications view.
  redirect('/applications');
}
