
'use client';
import { useEffect } from 'react';
import { ApplicationsTable } from '@/components/pages/applications-table';
import { useSearchStudentApplicationsMutation } from '@/services/applications.api';
import { useAppSelector } from '@/lib/redux/hooks';
import type { ApiApplication, ApplicationStatus, HydratedApplication } from '@/lib/definitions';

const STATUS: ApplicationStatus = 'Waitlisted';
const API_STATUSES = ['review-eop', 'faculty', 'waitlist'];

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

export default function WaitlistPage() {
  const [searchStudentApplications, { isLoading }] = useSearchStudentApplicationsMutation();
  const applicationData = useAppSelector((state) => state.applications.data[STATUS]);
  const error = useAppSelector((state) => state.applications.error[STATUS]);
  const collegeStream = useAppSelector((state) => state.filter.collegeStream);

  useEffect(() => {
    if (collegeStream) {
      API_STATUSES.forEach(apiStatus => {
        searchStudentApplications({
          organisation: { organisationId: "4c6e0de8-b80c-4548-8bb3-5a32deb14fc0", name: "Marquette University" },
          admissionStatus: apiStatus,
          collegeStream: collegeStream,
          pagination: { pageNo: 0, totalSize: 0 },
        });
      });
    }
  }, [collegeStream, searchStudentApplications]);

  if (error) {
    return <div>Error loading applications: {error}</div>;
  }

  return (
    <ApplicationsTable
      title="Waitlisted Applications"
      applications={transformData(applicationData, STATUS)}
      status={STATUS}
      isLoading={isLoading || !applicationData}
      apiStatus={'review-eop'}
    />
  );
}
