import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/pages/applications-table';

export const dynamic = 'force-dynamic';

export default function FinalizedApplicationsPage() {
  const applicationData = getHydratedApplications('Approved');

  return (
    <ApplicationsTable 
      title="Finalized Applications"
      applications={applicationData}
    />
  );
}
