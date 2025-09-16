import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/applications-table';

export const dynamic = 'force-dynamic';

export default function DeniedPage() {
  const applicationData = getHydratedApplications('Rejected');

  return (
    <ApplicationsTable 
      title="Denied Applications"
      applications={applicationData}
    />
  );
}