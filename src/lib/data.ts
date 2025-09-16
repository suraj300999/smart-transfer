import type { Student, StudentApplication } from './definitions';

export const students: Student[] = [
  { id: 'stu_001', name: 'Darren Annor', email: 'darren.a@university.edu', gpa: 3.83, act: null, counselor: 'Mia Gray' },
  { id: 'stu_002', name: 'Alex Medeiros', email: 'alex.m@university.edu', gpa: 3.58, act: null, counselor: 'Daniel Hughes' },
  { id: 'stu_003', name: 'Misha Liberman', email: 'misha.l@university.edu', gpa: 3.85, act: null, counselor: 'Isabella Ward' },
  { id: 'stu_004', name: 'Jackie Reardon', email: 'jackie.r@university.edu', gpa: null, act: null, counselor: 'Emma Cooper' },
  { id: 'stu_005', name: 'Aidan Rogalski', email: 'aidan.r@university.edu', gpa: 3.59, act: null, counselor: 'Abigail Fisher' },
  { id: 'stu_006', name: 'Jimmy Redfern', email: 'jimmy.r@university.edu', gpa: 3.9, act: null, counselor: 'Alice Bennett' },
  { id: 'stu_007', name: 'Emma Alvarez Diaz', email: 'emma.a@university.edu', gpa: 3.96, act: null, counselor: 'Abigail Fisher' },
  { id: 'stu_008', name: 'Max Olson', email: 'max.o@university.edu', gpa: 3.44, act: null, counselor: 'Joseph Simmons' },
];

export const applications: StudentApplication[] = [
  { id: 'app_006269153', studentId: 'stu_001', date: '2023-10-01', status: 'Pending' },
  { id: 'app_006267731', studentId: 'stu_002', date: '2023-10-02', status: 'Reviewed' },
  { id: 'app_006271950', studentId: 'stu_003', date: '2023-10-02', status: 'Pending' },
  { id: 'app_006263863', studentId: 'stu_004', date: '2023-10-03', status: 'Pending' },
  { id: 'app_006270799', studentId: 'stu_005', date: '2023-10-04', status: 'Pending' },
  { id: 'app_006260625', studentId: 'stu_006', date: '2023-10-05', status: 'Pending' },
  { id: 'app_006257379', studentId: 'stu_007', date: '2023-10-05', status: 'Pending' },
  { id: 'app_006260858', studentId: 'stu_008', date: '2023-10-05', status: 'Pending' },
];
