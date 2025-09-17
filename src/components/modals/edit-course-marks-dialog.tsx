
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { X } from 'lucide-react';

type SemesterGrade = { s1: string | null; s2: string | null; };

type EditCourseMarksDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  grades: SemesterGrade;
};

export function EditCourseMarksDialog({
  isOpen,
  onClose,
  courseName,
  grades,
}: EditCourseMarksDialogProps) {
  
  // We can add state here to manage form inputs if needed
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Course Marks</DialogTitle>
           <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        <Separator />
        <div className="py-4 space-y-6">
            {grades.s2 !== null && (
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold text-primary">{courseName}</p>
                        <p className="text-sm text-muted-foreground">Term: S2</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Label htmlFor="mark-s2" className="w-16">Mark:</Label>
                        <Input id="mark-s2" defaultValue={grades.s2 || ''} />
                    </div>
                </div>
            )}
            
            {grades.s1 !== null && (
                <>
                    <Separator />
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-primary">{courseName}</p>
                            <p className="text-sm text-muted-foreground">Term: S1</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Label htmlFor="mark-s1" className="w-16">Mark:</Label>
                            <Input id="mark-s1" defaultValue={grades.s1 || ''} />
                        </div>
                    </div>
                </>
            )}
        </div>
        <DialogFooter>
          <Button type="submit" onClick={onClose} className="w-full">Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
