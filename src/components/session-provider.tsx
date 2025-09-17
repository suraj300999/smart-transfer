
'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { loginSuccess } from '@/lib/redux/features/auth/auth-slice';
import { revalidateSession } from '@/lib/actions';
import { usePathname, useRouter } from 'next/navigation';

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const [isSessionChecked, setIsSessionChecked] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkSession = async () => {
      // If we are already authenticated in Redux, no need to check again
      if (isAuthenticated) {
        setIsSessionChecked(true);
        return;
      }
      
      // Try to load from sessionStorage first for faster UI response
      try {
        const storedUser = sessionStorage.getItem('top5-user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          dispatch(loginSuccess(userData));
        }
      } catch (e) {
        console.error("Could not parse user data from sessionStorage", e);
        sessionStorage.removeItem('top5-user');
      }

      // Then, verify with the server
      const session = await revalidateSession();

      if (session.userData) {
        if (!isAuthenticated) {
           dispatch(loginSuccess(session.userData));
        }
      } else {
        const isAuthPage = pathname.includes('/login') || pathname.includes('/virtue') || pathname.includes('/lyon');
        if (!isAuthPage) {
            router.push('/lyon/login');
        }
      }
      
      setIsSessionChecked(true);
    };

    checkSession();
  }, [dispatch, isAuthenticated, router, pathname]);

  // Render nothing until the session has been checked
  // This prevents a flash of unauthenticated content
  if (!isSessionChecked) {
    return null; 
  }

  return <>{children}</>;
}
