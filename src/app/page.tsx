
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function RootPage() {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');

  if (authToken) {
    // Redirect authenticated users to the main app dashboard.
    // The (app) group handles the layout with the sidebar.
    redirect('/home');
  } else {
    // Redirect unauthenticated users to the login page.
    redirect('/lyon/login');
  }

  return null; // This page will never be rendered directly.
}
