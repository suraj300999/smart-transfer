// This page is no longer needed as the dynamic route /[theme]/login handles all themed login pages.
// We will redirect to the dynamic route for backward compatibility.
import { redirect } from 'next/navigation';

export default function VirtueLoginPage() {
  redirect('/virtue/login');
}
