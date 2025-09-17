'use client';
import { useEffect, useCallback } from 'react';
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
  const user = useAppSelector((state) => state.auth.user);
  const applicationData = useAppSelector((state) => state.applications.data[STATUS]);
  const error = useAppSelector((state) => state.applications.error[STATUS]);

  const fetchApplications = useCallback((filters: { collegeStream?: string } = {}) => {
    if (user?.orgRef?.id) {
      searchStudentApplications({
        organisation: { organisationId: user.orgRef.id },
        admissionStatus: API_STATUS,
        collegeStream: filters.collegeStream,
        pagination: { pageNo: 0, totalSize: 0 },
      });
    }
  }, [user, searchStudentApplications]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  if (error) {
    return <div>Error loading applications: {error}</div>;
  }

  return (
    <ApplicationsTable
      title="Finalized Applications"
      applications={transformData(applicationData, STATUS)}
      status={STATUS}
      isLoading={isLoading || !applicationData}
      onFilterChange={fetchApplications}
    />
  );
}
