export type Student = {
  id: string;
  name: string;
  email: string;
  gpa: number | null;
  act: number | null;
  counselor: string;
};

export type ApplicationStatus = 'Pending' | 'Reviewed' | 'Approved' | 'Rejected' | 'Waitlisted' | 'Registrar Review' | 'Faculty Review';

export type StudentApplication = {
  id: string;
  studentId: string;
  date: string;
  status: ApplicationStatus;
};
