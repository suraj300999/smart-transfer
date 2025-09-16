export type Student = {
  id: string;
  name: string;
  email: string;
  gpa: number | null;
  act: number | null;
  sat: number | null;
  counselor: string;
  courseApplied: string;
  isFirstGeneration: boolean;
  faculty: string;
  isAthlete: boolean;
  isTwin: boolean;
  isLegacy: boolean;
};

export type ApplicationStatus = 'Pending' | 'Reviewed' | 'Approved' | 'Rejected' | 'Waitlisted' | 'Registrar Review' | 'Faculty Review';

export type StudentApplication = {
  id: string;
  studentId: string;
  date: string;
  status: ApplicationStatus;
};

export type Course = {
    name: string;
    grade: string;
    isAp?: boolean;
};

export type Semester = {
    id: string;
    name: string;
    year: string;
    courses: Course[];
};

export type Transcript = {
    studentId: string;
    gpa: number;
    classRank: string;
    semesters: Semester[];
};
