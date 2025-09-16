import { applications, students } from '@/lib/data';
import { ApplicationsTable } from '@/components/applications-table';

export default function FacultyReviewPage() {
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

  // This is a placeholder. You would filter based on a "Faculty Review" status.
  const facultyReviewApps = applicationData.slice(0, 2);

  return (
    <ApplicationsTable 
      title="Faculty's Review"
      applications={facultyReviewApps}
    />
  );
}
