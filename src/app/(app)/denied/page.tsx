
'use client';
import { ApplicationsTable } from '@/components/pages/applications-table';
import { useAppSelector } from '@/lib/redux/hooks';
import type { ApplicationStatus } from '@/lib/definitions';

const STATUS: ApplicationStatus = 'Rejected';
const API_STATUS = 'denied';

export default function DeniedPage() {
  const applicationData = useAppSelector((state) => state.applications.data[STATUS]);
  const isLoading = useAppSelector((state) => state.applications.loading[STATUS]) ?? !applicationData;
  const error = useAppSelector((state) => state.applications.error[STATUS]);

  if (error) {
    return <div>Error loading applications: {error}</div>;
  }

  return (
    <ApplicationsTable
      title="Denied Applications"
      applications={applicationData || []}
      status={STATUS}
      isLoading={isLoading}
      apiStatus={API_STATUS}
    />
  );
}
