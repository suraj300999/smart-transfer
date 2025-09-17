
'use client';

import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '../ui/button';
import { Pencil } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { EditCourseMarksDialog } from '../modals/edit-course-marks-dialog';

type SemesterGrade = { s1: string | null; s2: string | null; };
type ViewMode = 'year' | 'semester';
type CourseData = {
    subject: string;
    grade9: SemesterGrade;
    grade10: SemesterGrade;
    grade11: SemesterGrade;
    grade12: SemesterGrade;
};

const gradeData: CourseData[] = [
    { subject: 'English', grade9: {s1: 'A', s2: 'B'}, grade10: {s1: 'A', s2: 'A'}, grade11: {s1: 'A', s2: null}, grade12: {s1: null, s2: null} },
    { subject: 'Math', grade9: {s1: 'A', s2: 'A'}, grade10: {s1: 'A', s2: 'A'}, grade11: {s1: 'A', s2: 'A'}, grade12: {s1: 'A', s2: 'B'} },
    { subject: 'Science', grade9: {s1: 'A', s2: 'A'}, grade10: {s1: 'A', s2: 'A'}, grade11: {s1: 'A', s2: 'A'}, grade12: {s1: 'A', s2: 'A'} },
    { subject: 'Social Studies', grade9: {s1: 'A', s2: 'A'}, grade10: {s1: 'A', s2: 'A'}, grade11: {s1: 'A', s2: null}, grade12: {s1: null, s2: null} },
    { subject: 'Foreign Language', grade9: {s1: null, s2: null}, grade10: {s1: 'A', s2: 'A'}, grade11: {s1: 'A', s2: 'A'}, grade12: {s1: null, s2: null} },
    { subject: 'AP IB Course', grade9: {s1: null, s2: null}, grade10: {s1: null, s2: null}, grade11: {s1: 'A', s2: 'A'}, grade12: {s1: 'A', s2: 'B'} },
];

type DialogState = {
    isOpen: boolean;
    courseName: string;
    grades: SemesterGrade;
} | null;

function GradeCell({ grade, viewMode, onEdit }: { grade: SemesterGrade, viewMode: ViewMode, onEdit: () => void }) {
    const hasGrades = grade.s1 || grade.s2;

    if (!hasGrades) {
        return (
             <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">-</span>
                 <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary shrink-0" onClick={onEdit}>
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Edit Grade</span>
                </Button>
            </div>
        );
    }
    
    const yearlyGrade = grade.s1 || grade.s2;

    return (
        <div className="flex items-center justify-between gap-4">
            <div className="flex gap-4">
                {viewMode === 'semester' ? (
                    <>
                        {grade.s1 && <span>S1: {grade.s1}</span>}
                        {grade.s2 && <span>S2: {grade.s2}</span>}
                    </>
                ) : (
                    <span>{yearlyGrade}</span>
                )}
            </div>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary shrink-0" onClick={onEdit}>
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit Grade</span>
            </Button>
        </div>
    );
}

export function GradeSummaryTable() {
    const [viewMode, setViewMode] = useState<ViewMode>('semester');
    const [dialogState, setDialogState] = useState<DialogState>(null);
    
    const handleViewChange = (value: string) => {
        if (value) {
            setViewMode(value as ViewMode);
        }
    };
    
    const handleEditClick = (subject: string, gradeLevel: string, grades: SemesterGrade) => {
        setDialogState({
            isOpen: true,
            courseName: `${subject} ${gradeLevel.replace('th Grade', '')}`, // e.g., "English 9"
            grades
        });
    };

    const handleDialogClose = () => {
        setDialogState(null);
    };

    return (
        <>
            <div className="space-y-4">
                <div className="flex justify-end">
                    <ToggleGroup type="single" value={viewMode} onValueChange={handleViewChange} size="sm">
                        <ToggleGroupItem value="year">Year</ToggleGroupItem>
                        <ToggleGroupItem value="semester">Semester</ToggleGroupItem>
                    </ToggleGroup>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/50">
                                <TableHead className="w-1/5 font-semibold text-primary">Subject</TableHead>
                                <TableHead className="w-1/5 font-semibold text-foreground">9th Grade</TableHead>
                                <TableHead className="w-1/5 font-semibold text-foreground">10th Grade</TableHead>
                                <TableHead className="w-1/5 font-semibold text-foreground">11th Grade</TableHead>
                                <TableHead className="w-1/5 font-semibold text-foreground">12th Grade</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {gradeData.map((row) => (
                                <TableRow key={row.subject}>
                                    <TableCell className="font-medium text-primary">{row.subject}</TableCell>
                                    <TableCell><GradeCell grade={row.grade9} viewMode={viewMode} onEdit={() => handleEditClick(row.subject, '9th Grade', row.grade9)} /></TableCell>
                                    <TableCell><GradeCell grade={row.grade10} viewMode={viewMode} onEdit={() => handleEditClick(row.subject, '10th Grade', row.grade10)}/></TableCell>
                                    <TableCell><GradeCell grade={row.grade11} viewMode={viewMode} onEdit={() => handleEditClick(row.subject, '11th Grade', row.grade11)}/></TableCell>
                                    <TableCell><GradeCell grade={row.grade12} viewMode={viewMode} onEdit={() => handleEditClick(row.subject, '12th Grade', row.grade12)}/></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
             {dialogState && (
                <EditCourseMarksDialog 
                    isOpen={dialogState.isOpen}
                    onClose={handleDialogClose}
                    courseName={dialogState.courseName}
                    grades={dialogState.grades}
                />
            )}
        </>
    );
}
