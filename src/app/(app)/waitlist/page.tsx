import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/pages/applications-table';

export const dynamic = 'force-dynamic';

export default function WaitlistPage() {
  const applicationData = getHydratedApplications('Waitlisted');

  return (
    <ApplicationsTable 
      title="Waitlisted Applications"
      applications={applicationData} 
    />
  );
}
