import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from './ui/button';
import { Pencil } from 'lucide-react';

const gradeData = [
    { subject: 'English', grade9: 'A', grade10: 'A', grade11: 'A', grade12: '-' },
    { subject: 'Math', grade9: 'A', grade10: 'A', grade11: 'A', grade12: 'A' },
    { subject: 'Science', grade9: 'A', grade10: 'A', grade11: 'A', grade12: 'A' },
    { subject: 'Social Studies', grade9: 'A', grade10: 'A', grade11: 'A', grade12: '-' },
    { subject: 'Foreign Language', grade9: '-', grade10: 'A', grade11: 'A', grade12: '-' },
    { subject: 'AP IB Course', grade9: '-', grade10: '-', grade11: 'A', grade12: 'A' },
];

function GradeCell({ grade }: { grade: string }) {
    if (grade === '-') {
        return <span className="text-muted-foreground">{grade}</span>;
    }
    return (
        <div className="flex items-center justify-between">
            <span>{grade}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-primary">
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit Grade</span>
            </Button>
        </div>
    );
}

export function GradeSummaryTable() {
    return (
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
                            <TableCell><GradeCell grade={row.grade9} /></TableCell>
                            <TableCell><GradeCell grade={row.grade10} /></TableCell>
                            <TableCell><GradeCell grade={row.grade11} /></TableCell>
                            <TableCell><GradeCell grade={row.grade12} /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
