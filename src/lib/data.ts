
import type { Student, StudentApplication, ApplicationStatus, Transcript, HydratedApplication } from './definitions';

// In-memory store to simulate a database.
let students: Student[] = [
  { id: 'stu_001', name: 'Emily Lindsey', email: 'emily.l@example.com', gpa: 3.8, act: 32, sat: 1450, courseApplied: 'Computer Science', faculty: 'Engineering', isLegacy: false, isAthlete: true, isFirstGeneration: true, isTwin: false },
  { id: 'stu_002', name: 'John Allen', email: 'john.a@example.com', gpa: 3.5, act: 29, sat: 1350, courseApplied: 'Biology', faculty: 'Arts & Sciences', isLegacy: true, isAthlete: false, isFirstGeneration: false, isTwin: false },
  { id: 'stu_003', name: 'Maria Garcia', email: 'maria.g@example.com', gpa: 3.9, act: 34, sat: 1500, courseApplied: 'Education', faculty: 'Education and Social Work', isLegacy: false, isAthlete: false, isFirstGeneration: false, isTwin: true },
  { id: 'stu_004', name: 'David Smith', email: 'david.s@example.com', gpa: 3.2, act: 26, sat: 1200, courseApplied: 'Mechanical Engineering', faculty: 'Engineering', isLegacy: false, isAthlete: true, isFirstGeneration: false, isTwin: false },
  { id: 'stu_005', name: 'Sophia Chen', email: 'sophia.c@example.com', gpa: 4.0, act: 35, sat: 1550, courseApplied: 'History', faculty: 'Arts & Sciences', isLegacy: false, isAthlete: false, isFirstGeneration: true, isTwin: false },
  { id: 'stu_006', name: 'Michael Brown', email: 'michael.b@example.com', gpa: 3.7, act: 30, sat: 1400, courseApplied: 'Social Work', faculty: 'Education and Social Work', isLegacy: false, isAthlete: false, isFirstGeneration: false, isTwin: false },
];

let applications: StudentApplication[] = [
  { id: 'app_001', studentId: 'stu_001', status: 'Pending', counselor: 'Dr. Evelyn Reed' },
  { id: 'app_002', studentId: 'stu_002', status: 'Reviewed', counselor: 'Mr. David Chen' },
  { id: 'app_003', studentId: 'stu_003', status: 'Registrar Review', counselor: 'Ms. Sarah Jones' },
  { id: 'app_004', studentId: 'stu_004', status: 'Faculty Review', counselor: 'Dr. Evelyn Reed' },
  { id: 'app_005', studentId: 'stu_005', status: 'Approved', counselor: 'Mr. David Chen' },
  { id: 'app_006', studentId: 'stu_006', status: 'Waitlisted', counselor: 'Ms. Sarah Jones' },
  { id: 'app_007', studentId: 'stu_003', status: 'Rejected', counselor: 'Ms. Sarah Jones' },
];

let transcripts: Transcript[] = [
    {
        studentId: 'stu_001',
        classRank: '5/500',
        gpa: '3.8',
        semesters: [
            { id: 'sem1', name: 'Semester 1', year: '2022', courses: [{ name: 'Algebra II', grade: 'A', isAp: false }, { name: 'English 10', grade: 'A', isAp: false }, { name: 'Biology', grade: 'B', isAp: false }] },
            { id: 'sem2', name: 'Semester 2', year: '2022', courses: [{ name: 'Pre-Calculus', grade: 'A', isAp: false }, { name: 'English 10', grade: 'A', isAp: true }, { name: 'Chemistry', grade: 'A', isAp: false }] },
            { id: 'sem3', name: 'Semester 3', year: '2023', courses: [{ name: 'Calculus', grade: 'A', isAp: true }, { name: 'English 11', grade: 'B', isAp: true }, { name: 'Physics', grade: 'B', isAp: false }] },
            { id: 'sem4', name: 'Semester 4', year: '2023', courses: [{ name: 'Statistics', grade: 'A', isAp: true }, { name: 'English 11', grade: 'A', isAp: true }, { name: 'US History', grade: 'A', isAp: true }] },
            { id: 'sem5', name: 'Semester 5', year: '2024', courses: [{ name: 'Computer Science', grade: 'A', isAp: true }, { name: 'World Literature', grade: 'A', isAp: false }, { name: 'Government', grade: 'A', isAp: true }] },
        ]
    }
];

// --- API Functions ---

export function getStudentById(id: string): Student | undefined {
  return students.find(s => s.id === id);
}

export function getApplicationByStudentId(studentId: string): StudentApplication | undefined {
  return applications.find(a => a.studentId === studentId);
}

export function getTranscriptByStudentId(studentId: string): Transcript | undefined {
  return transcripts.find(t => t.studentId === studentId);
}


export function getHydratedApplications(status: ApplicationStatus): HydratedApplication[] {
  return applications
    .filter(app => app.status === status)
    .map(hydrateApplication)
    .filter((app): app is HydratedApplication => app !== undefined);
}

export function getAllHydratedApplications(): HydratedApplication[] {
    return applications
        .map(hydrateApplication)
        .filter((app): app is HydratedApplication => app !== undefined);
}

export function updateApplicationStatus(studentId: string, status: ApplicationStatus): boolean {
  const appIndex = applications.findIndex(a => a.studentId === studentId);
  if (appIndex > -1) {
    applications[appIndex].status = status;
    return true;
  }
  return false;
}

export function getApplicationCounts(): Record<string, number> {
  const counts: Record<string, number> = {
    "Incoming Applications": 0,
    "Mapped Applications": 0,
    "Registrar Review": 0,
    "Faculty's Review": 0,
    "Finalized Applications": 0,
    "Waitlist": 0,
    "Denied": 0,
  };

  const statusMap: Record<ApplicationStatus, string> = {
    'Pending': "Incoming Applications",
    'Reviewed': "Mapped Applications",
    'Registrar Review': "Registrar Review",
    'Faculty Review': "Faculty's Review",
    'Approved': "Finalized Applications",
    'Waitlisted': "Waitlist",
    'Rejected': "Denied"
  };

  for (const app of applications) {
    const statusKey = statusMap[app.status];
    if (statusKey in counts) {
      counts[statusKey]++;
    }
  }

  return counts;
}

// --- Helper Functions ---
function hydrateApplication(app: StudentApplication): HydratedApplication | undefined {
  const student = getStudentById(app.studentId);
  if (!student) {
    return undefined;
  }
  
  const [firstName, ...lastNameParts] = student.name.split(' ');
  const lastName = lastNameParts.join(' ');

  return {
    ...app,
    studentName: student.name,
    firstName: firstName,
    lastName: lastName,
    gpa: student.gpa,
    act: student.act,
    counselor: app.counselor,
    studentData: student,
  };
}
