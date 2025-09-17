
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

export type HydratedApplication = {
  id: string; // application id
  studentId: string;
  status: ApplicationStatus;
  studentName: string;
  firstName: string;
  lastName: string;
  gpa: number | null;
  act: number | null;
  counselor: string;
  studentData?: Student; // This can be deprecated if not used
};

// Represents the application data structure from the API
export interface ApiApplication {
  id: string;
  organisation: {
    organisationId: string;
    name: string;
  };
  applicationId: string;
  firstName: string;
  lastName: string;
  act: number;
  sat: number;
  gpa: number;
  counselorName: string;
  admissionStatus: string;
  collegeStream: string;
}
