
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function RootPage() {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');

  if (authToken) {
    // If the user is authenticated, go to the main applications dashboard.
    redirect('/applications');
  } else {
    // If the user is not authenticated, go to the login page.
    redirect('/lyon/login');
  }
}
