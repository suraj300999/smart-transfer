
'use client';
import { useEffect } from 'react';
import { ApplicationsTable } from '@/components/pages/applications-table';
import { useSearchStudentApplicationsMutation } from '@/services/applications.api';
import { useAppSelector } from '@/lib/redux/hooks';
import type { ApiApplication, ApplicationStatus, HydratedApplication } from '@/lib/definitions';

const STATUS: ApplicationStatus = 'Approved';
const API_STATUS = 'admissible';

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

export default function FinalizedApplicationsPage() {
  const [searchStudentApplications, { isLoading }] = useSearchStudentApplicationsMutation();
  const applicationData = useAppSelector((state) => state.applications.data[STATUS]);
  const error = useAppSelector((state) => state.applications.error[STATUS]);
  const collegeStream = useAppSelector((state) => state.filter.collegeStream);

  useEffect(() => {
    if (collegeStream) {
      searchStudentApplications({
        organisation: { organisationId: "4c6e0de8-b80c-4548-8bb3-5a32deb14fc0", name: "Marquette University" },
        admissionStatus: API_STATUS,
        collegeStream: collegeStream,
        pagination: { pageNo: 0, totalSize: 0 },
      });
    }
  }, [collegeStream, searchStudentApplications]);

  if (error) {
    return <div>Error loading applications: {error}</div>;
  }

  return (
    <ApplicationsTable
      title="Finalized Applications"
      applications={transformData(applicationData, STATUS)}
      status={STATUS}
      isLoading={isLoading || !applicationData}
      apiStatus={API_STATUS}
    />
  );
}
