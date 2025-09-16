import type { Student, StudentApplication, ApplicationStatus, Transcript } from './definitions';

// In-memory store to simulate a database.
let students: Student[] = [
  { id: 'stu_001', name: 'Darren Annor', email: 'darren.a@university.edu', gpa: 3.83, act: null, sat: 1400, counselor: 'Mia Gray', courseApplied: 'Computer Science', isFirstGeneration: true, faculty: 'Engineering', isAthlete: false, isTwin: false, isLegacy: false },
  { id: 'stu_002', name: 'Alex Medeiros', email: 'alex.m@university.edu', gpa: 3.58, act: 28, sat: 1320, counselor: 'Daniel Hughes', courseApplied: 'Business Administration', isFirstGeneration: false, faculty: 'Business', isAthlete: true, isTwin: false, isLegacy: true },
  { id: 'stu_003', name: 'Misha Liberman', email: 'misha.l@university.edu', gpa: 3.85, act: 32, sat: null, counselor: 'Isabella Ward', courseApplied: 'Social Work', isFirstGeneration: false, faculty: 'Social Work', isAthlete: false, isTwin: true, isLegacy: false },
  { id: 'stu_004', name: 'Jackie Reardon', email: 'jackie.r@university.edu', gpa: null, act: null, sat: 1500, counselor: 'Emma Cooper', courseApplied: 'Fine Arts', isFirstGeneration: true, faculty: 'Arts & Sciences', isAthlete: false, isTwin: false, isLegacy: false },
  { id: 'stu_005', name: 'Aidan Rogalski', email: 'aidan.r@university.edu', gpa: 3.59, act: 29, sat: 1350, counselor: 'Abigail Fisher', courseApplied: 'Mechanical Engineering', isFirstGeneration: false, faculty: 'Engineering', isAthlete: true, isTwin: false, isLegacy: false },
  { id: 'stu_006', name: 'Jimmy Redfern', email: 'jimmy.r@university.edu', gpa: 3.9, act: 34, sat: 1550, counselor: 'Alice Bennett', courseApplied: 'Economics', isFirstGeneration: false, faculty: 'Arts & Sciences', isAthlete: false, isTwin: false, isLegacy: true },
  { id: 'stu_007', name: 'Emma Alvarez Diaz', email: 'emma.a@university.edu', gpa: 3.96, act: 35, sat: 1580, counselor: 'Abigail Fisher', courseApplied: 'Biology', isFirstGeneration: true, faculty: 'Arts & Sciences', isAthlete: true, isTwin: false, isLegacy: false },
  { id: 'stu_008', name: 'Max Olson', email: 'max.o@university.edu', gpa: 3.44, act: 27, sat: 1280, counselor: 'Joseph Simmons', courseApplied: 'History', isFirstGeneration: false, faculty: 'Arts & Sciences', isAthlete: false, isTwin: false, isLegacy: false },
];

let applications: StudentApplication[] = [
  { id: 'app_006269153', studentId: 'stu_001', date: '2023-10-01', status: 'Pending' },
  { id: 'app_006267731', studentId: 'stu_002', date: '2023-10-02', status: 'Reviewed' },
  { id: 'app_006271950', studentId: 'stu_003', date: '2023-10-02', status: 'Pending' },
  { id: 'app_006263863', studentId: 'stu_004', date: '2023-10-03', status: 'Pending' },
  { id: 'app_006270799', studentId: 'stu_005', date: '2023-10-04', status: 'Waitlisted' },
  { id: 'app_006260625', studentId: 'stu_006', date: '2023-10-05', status: 'Faculty Review' },
  { id: 'app_006257379', studentId: 'stu_007', date: '2023-10-05', status: 'Approved' },
  { id: 'app_006260858', studentId: 'stu_008', date: '2023-10-05', status: 'Rejected' },
];

let transcripts: Transcript[] = [
    {
        studentId: 'stu_001',
        gpa: 3.87,
        classRank: '14 / 137',
        semesters: [
            {
                id: 'sem_s2_12_2425',
                name: 'S2 - 12',
                year: '2024-25',
                courses: [
                    { name: 'College Success', grade: 'A' },
                    { name: 'AP Biology', grade: 'B', isAp: true },
                    { name: 'Band IV', grade: 'A' },
                    { name: 'Anatomy/Physiology', grade: 'A' },
                    { name: 'Honors Pre Calculus', grade: 'B' },
                    { name: 'AP English Literature', grade: 'B', isAp: true },
                ]
            },
            {
                id: 'sem_s1_12_2425',
                name: 'S1 - 12',
                year: '2024-25',
                courses: [
                    { name: 'College Success', grade: 'A' },
                    { name: 'AP Biology', grade: 'B', isAp: true },
                    { name: 'Band IV', grade: 'A' },
                    { name: 'Anatomy/Physiology', grade: 'A' },
                    { name: 'Honors Pre Calculus', grade: 'B' },
                    { name: 'AP English Literature', grade: 'A', isAp: true },
                ]
            },
            {
                id: 'sem_s2_11_2324',
                name: 'S2 - 11',
                year: '2023-24',
                courses: [
                    { name: 'Chemistry', grade: 'A' },
                    { name: 'Band III', grade: 'A' },
                    { name: 'Survey of Business', grade: 'A' },
                    { name: 'AP English Language', grade: 'A', isAp: true },
                    { name: 'Spanish II', grade: 'A' },
                    { name: 'Algebra II (honors)', grade: 'A' },
                    { name: 'AP US Government', grade: 'A', isAp: true },
                ]
            },
             {
                id: 'sem_s1_11_2324',
                name: 'S1 - 11',
                year: '2023-24',
                courses: [
                    { name: 'Chemistry', grade: 'B' },
                    { name: 'Band III', grade: 'A' },
                    { name: 'Survey of Business', grade: 'A' },
                    { name: 'AP English Language', grade: 'B', isAp: true },
                    { name: 'Spanish II', grade: 'A' },
                    { name: 'Algebra II (honors)', grade: 'B' },
                    { name: 'AP US Government', grade: 'A', isAp: true },
                ]
            },
             {
                id: 'sem_s2_10_2223',
                name: 'S2 - 10',
                year: '2022-23',
                courses: [
                    { name: 'World History', grade: 'A' },
                    { name: 'Geometry', grade: 'A' },
                    { name: 'English 10', grade: 'B' },
                    { name: 'Biology', grade: 'A' },
                ]
            },
            {
                id: 'sem_s1_10_2223',
                name: 'S1 - 10',
                year: '2022-23',
                courses: [
                    { name: 'World History', grade: 'A' },
                    { name: 'Geometry', grade: 'B' },
                    { name: 'English 10', grade: 'A' },
                    { name: 'Biology', grade: 'A' },
                ]
            }
        ]
    }
]

// Functions to interact with the in-memory store.
export function getStudents() {
  return students;
}

export function getApplications() {
  return applications;
}

export function getStudentById(id: string) {
    return students.find(s => s.id === id);
}

export function getApplicationByStudentId(studentId: string) {
    return applications.find(a => a.studentId === studentId);
}

export function getTranscriptByStudentId(studentId: string): Transcript | undefined {
    // For now, return the first transcript for any student for demo purposes
    return transcripts[0];
}

export function updateApplicationStatus(studentId: string, newStatus: ApplicationStatus) {
  const applicationIndex = applications.findIndex(app => app.studentId === studentId);
  if (applicationIndex !== -1) {
    applications[applicationIndex].status = newStatus;
    return true;
  }
  return false;
}

export function getApplicationsByStatus(status: ApplicationStatus) {
    return applications.filter(app => app.status === status);
}

// A helper function to combine student and application data
export function getHydratedApplications(status?: ApplicationStatus) {
    const apps = status ? getApplicationsByStatus(status) : getApplications();
    const allStudents = getStudents();

    return apps.map(app => {
        const student = allStudents.find(s => s.id === app.studentId);
        return {
            ...app,
            studentName: student?.name || 'Unknown',
            firstName: student?.name.split(' ')[0] || '',
            lastName: student?.name.split(' ')[1] || '',
            gpa: student?.gpa,
            act: student?.act,
            sat: student?.sat,
            counselor: student?.counselor,
            studentData: student,
        };
    });
}
