
import { redirect } from 'next/navigation';

export default function HomePage() {
  // Authenticated users should be redirected to the main applications dashboard.
  redirect('/applications');
}
