import { applications, students } from '@/lib/data';
import { ApplicationsTable } from '@/components/applications-table';

export default function RegistrarReviewPage() {
  const applicationData = applications.map(app => {
    const student = students.find(s => s.id === app.studentId);
    return {
      ...app,
      studentName: student?.name || 'Unknown',
      firstName: student?.name.split(' ')[0] || '',
      lastName: student?.name.split(' ')[1] || '',
      gpa: student?.gpa,
      act: student?.act,
      counselor: student?.counselor,
    };
  });

  // This is a placeholder. You would filter based on a "Registrar Review" status.
  const registrarReviewApps = applicationData.slice(2, 4);

  return (
    <ApplicationsTable 
      title="Registrar Review"
      applications={registrarReviewApps}
    />
  );
}
