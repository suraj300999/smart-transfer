
'use client';

import { useEffect, useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { loginSuccess } from '@/lib/redux/features/auth-slice';
import { revalidateSession } from '@/lib/actions';
import { usePathname, useRouter } from 'next/navigation';
import { useLazySearchStudentApplicationsQuery, useLazyCountStudentApplicationsQuery } from '@/services/applications.api';

const ALL_STATUSES = [
    'incomplete',
    'kph-pch-review',
    'review-deny',
    'admissible',
    'review-eop',
    'denied',
    'waitlist'
];

const ITEMS_PER_PAGE = 10;

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const collegeStream = useAppSelector((state) => state.filter.collegeStream);
  const [isSessionChecked, setIsSessionChecked] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [triggerSearch] = useLazySearchStudentApplicationsQuery();
  const [triggerCount] = useLazyCountStudentApplicationsQuery();
  const hasFetchedData = useRef(false);

  useEffect(() => {
    const isAuthPage = pathname.includes('/login') || pathname.includes('/virtue') || pathname.includes('/lyon');

    if (isAuthPage) {
      setIsSessionChecked(true);
      return;
    }
    
    const checkSession = async () => {
      let userData = user;
      
      if (!isAuthenticated) {
        try {
          const storedUser = sessionStorage.getItem('top5-user');
          if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            dispatch(loginSuccess(parsedUser));
            userData = parsedUser;
          }
        } catch (e) {
          console.error("Could not parse user data from sessionStorage", e);
          sessionStorage.removeItem('top5-user');
        }
      }

      const session = await revalidateSession();
      if (session.userData) {
        if (!isAuthenticated) {
           dispatch(loginSuccess(session.userData));
        }
        userData = session.userData;
      }
      
      if (userData && collegeStream && !hasFetchedData.current) {
          hasFetchedData.current = true; // Mark as fetched
          for (const status of ALL_STATUSES) {
              const payload = {
                  organisation: { organisationId: "4c6e0de8-b80c-4548-8bb3-5a32deb14fc0", name: "Marquette University" },
                  admissionStatus: status,
                  collegeStream: collegeStream,
              };
              triggerSearch({
                  ...payload,
                  pagination: { pageNo: 0, totalSize: ITEMS_PER_PAGE },
              });
              triggerCount(payload);
          }
      } else if (!session.userData && !isAuthPage) {
        router.push('/lyon/login');
      }
      
      setIsSessionChecked(true);
    };

    checkSession();
  }, [dispatch, isAuthenticated, user, router, pathname, triggerSearch, triggerCount, collegeStream]);

  if (!isSessionChecked) {
    return null; 
  }

  return <>{children}</>;
}
