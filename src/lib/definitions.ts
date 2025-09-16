export type Student = {
  id: string;
  name: string;
  email: string;
};

export type StudentApplication = {
  id: string;
  studentId: string;
  date: string;
  status: 'Pending' | 'Reviewed' | 'Approved' | 'Rejected';
};
