import type { Student, StudentApplication } from './definitions';

export const students: Student[] = [
  { id: 'stu_001', name: 'Alice Johnson', email: 'alice.j@university.edu' },
  { id: 'stu_002', name: 'Bob Williams', email: 'bob.w@university.edu' },
  { id: 'stu_003', name: 'Charlie Brown', email: 'charlie.b@university.edu' },
  { id: 'stu_004', name: 'Diana Miller', email: 'diana.m@university.edu' },
  { id: 'stu_005', name: 'Ethan Davis', email: 'ethan.d@university.edu' },
  { id: 'stu_006', name: 'Fiona Garcia', email: 'fiona.g@university.edu' },
];

export const applications: StudentApplication[] = [
  { id: 'app_12345', studentId: 'stu_001', date: '2023-10-01', status: 'Reviewed' },
  { id: 'app_12346', studentId: 'stu_002', date: '2023-10-02', status: 'Pending' },
  { id: 'app_12347', studentId: 'stu_003', date: '2023-10-02', status: 'Approved' },
  { id: 'app_12348', studentId: 'stu_004', date: '2023-10-03', status: 'Pending' },
  { id: 'app_12349', studentId: 'stu_005', date: '2023-10-04', status: 'Rejected' },
  { id: 'app_12350', studentId: 'stu_006', date: '2023-10-05', status: 'Pending' },
];
