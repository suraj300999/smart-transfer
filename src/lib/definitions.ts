export type Student = {
  id: string;
  name: string;
  email: string;
  gpa: number | null;
  act: number | null;
  counselor: string;
};

export type StudentApplication = {
  id: string;
  studentId: string;
  date: string;
  status: 'Pending' | 'Reviewed' | 'Approved' | 'Rejected';
};
