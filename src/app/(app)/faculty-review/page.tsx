import { getHydratedApplications } from '@/lib/data';
import { ApplicationsTable } from '@/components/pages/applications-table';

export const dynamic = 'force-dynamic';

export default function FacultyReviewPage() {
  const applicationData = getHydratedApplications('Faculty Review');

  return (
    <ApplicationsTable 
      title="Faculty's Review"
      applications={applicationData}
    />
  );
}
