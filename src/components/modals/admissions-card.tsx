
'use client';

import type { Student, StudentApplication } from '@/lib/definitions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { Separator } from '../ui/separator';

type AdmissionsCardProps = {
  isOpen: boolean;
  onClose: () => void;
  application: (StudentApplication & { studentData?: Student }) | null;
};

function InfoRow({ label, value }: { label: string, value: string | number | null | undefined | boolean }) {
    return (
        <div className="flex text-sm">
            <p className="w-1/2 text-muted-foreground">{label}</p>
            <p className="w-1/2 font-semibold text-foreground">
                {typeof value === 'boolean' ? (value ? 'True' : 'False') : value ?? '-'}
            </p>
        </div>
    );
}

function AcademicProfileItem({ label, value }: { label: string, value: string | number | null | undefined }) {
    return (
        <div className="text-center">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="font-semibold text-lg">{value ?? '-'}</p>
        </div>
    )
}

export function AdmissionsCard({ isOpen, onClose, application }: AdmissionsCardProps) {
  if (!application || !application.studentData) {
    return null;
  }
  const student = application.studentData;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-primary text-xl">Admissions Card</DialogTitle>
           <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        <Separator />
        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <InfoRow label="Student Id:" value={application.id.replace('app_', '')} />
            <InfoRow label="Student Name:" value={student.name} />
            <InfoRow label="Course Applied:" value={student.courseApplied} />
            <InfoRow label="Student Athlete Flag:" value={student.isAthlete} />
            <InfoRow label="1st Generation Student Flag:" value={student.isFirstGeneration} />
            <InfoRow label="Twin Flag:" value={student.isTwin} />
            <InfoRow label="Faculty:" value={student.faculty} />
            <InfoRow label="Legacy Flag:" value={student.isLegacy} />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">Academic Profile</h3>
            <Separator />
            <div className="grid grid-cols-3 gap-4 pt-4">
                <AcademicProfileItem label="ACT" value={student.act} />
                <AcademicProfileItem label="GPA" value={student.gpa} />
                <AcademicProfileItem label="SAT" value={student.sat} />
            </div>
            <Separator className="mt-4" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
