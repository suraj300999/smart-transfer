
export type Student = {
    id: string;
    name: string;
    email: string;
    gpa: number | null;
    act: number | null;
    sat: number | null;
    courseApplied: string;
    faculty: string;
    isLegacy: boolean;
    isAthlete: boolean;
    isFirstGeneration: boolean;
    isTwin: boolean;
};

export type ApplicationStatus = 'Pending' | 'Reviewed' | 'Registrar Review' | 'Faculty Review' | 'Approved' | 'Waitlisted' | 'Rejected';

export type StudentApplication = {
    id: string;
    studentId: string;
    status: ApplicationStatus;
    counselor: string;
};

export type TranscriptCourse = {
    name: string;
    grade: string;
    isAp: boolean;
};

export type TranscriptSemester = {
    id: string;
    name: string;
    year: string;
    courses: TranscriptCourse[];
};

export type Transcript = {
    studentId: string;
    classRank: string;
    gpa: string;
    semesters: TranscriptSemester[];
};

export type HydratedApplication = StudentApplication & {
  studentName: string;
  firstName: string;
  lastName: string;
  gpa: number | null;
  act: number | null;
  counselor: string;
  studentData?: Student;
};
