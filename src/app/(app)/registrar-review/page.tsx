import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/pages/applications-table';

export const dynamic = 'force-dynamic';

export default function RegistrarReviewPage() {
  const applicationData = getHydratedApplications('Registrar Review');

  return (
    <ApplicationsTable 
      title="Registrar Review"
      applications={applicationData}
    />
  );
}
