// This page is no longer directly used.
// The login form is now rendered through dynamic routes like /lyon/login or /virtue/login.
// We will redirect to a default theme.
import { redirect } from 'next/navigation';

export default function LoginPage() {
  redirect('/lyon/login');
}
