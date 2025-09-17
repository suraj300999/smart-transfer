import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/pages/applications-table';

export const dynamic = 'force-dynamic';

export default function ApplicationsPage() {
  const applicationData = getHydratedApplications('Pending');

  return (
   <ApplicationsTable 
      title="Incoming Applications"
      applications={applicationData}
    />
  );
}
