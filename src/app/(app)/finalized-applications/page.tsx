import { applications, students } from '@/lib/data';
import { ApplicationsTable } from '@/components/applications-table';

export default function FinalizedApplicationsPage() {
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

  return (
    <ApplicationsTable 
      title="Finalized Applications"
      applications={applicationData.filter(app => app.status === 'Approved')} 
    />
  );
}
