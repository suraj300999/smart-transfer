import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/applications-table';

export const dynamic = 'force-dynamic';

export default function MappedApplicationsPage() {
  const applicationData = getHydratedApplications('Reviewed');

  return (
    <ApplicationsTable 
      title="Mapped Applications"
      applications={applicationData}
    />
  );
}