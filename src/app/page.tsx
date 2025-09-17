
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function RootPage() {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');

  if (authToken) {
    redirect('/applications');
  } else {
    redirect('/lyon/login');
  }

  return null; // This page will never be rendered
}
