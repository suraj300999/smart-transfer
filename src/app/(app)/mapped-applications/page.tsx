
'use client';
import { ApplicationsTable } from '@/components/pages/applications-table';
import { useAppSelector } from '@/lib/redux/hooks';
import type { ApiApplication, ApplicationStatus, HydratedApplication } from '@/lib/definitions';
import { useSearchStudentApplicationsMutation } from '@/services/applications.api';

const STATUS: ApplicationStatus = 'Reviewed';
const API_STATUS = 'kph-pch-review';

const transformData = (data: ApiApplication[] = [], status: ApplicationStatus): HydratedApplication[] => {
  return data.map(app => ({
    id: app.id,
    studentId: app.applicationId,
    status: status,
    studentName: `${app.firstName} ${app.lastName}`,
    firstName: app.firstName,
    lastName: app.lastName,
    gpa: app.gpa,
    act: app.act,
    counselor: app.counselorName,
  }));
};

export default function MappedApplicationsPage() {
  const [searchStudentApplications, { isLoading }] = useSearchStudentApplicationsMutation();
  const applicationData = useAppSelector((state) => state.applications.data[STATUS]);
  const error = useAppSelector((state) => state.applications.error[STATUS]);

  if (error) {
    return <div>Error loading applications: {error}</div>;
  }

  return (
    <ApplicationsTable
      title="Mapped Applications"
      applications={transformData(applicationData, STATUS)}
      status={STATUS}
      isLoading={isLoading || !applicationData}
      apiStatus={API_STATUS}
    />
  );
}
