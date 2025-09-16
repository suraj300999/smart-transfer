'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { Label } from './ui/label';
import { FileDropzone } from './file-dropzone';

type StudentInfo = {
  name: string;
  email: string;
  applicationId: string;
};

export function TranscriptUploader({ studentInfo }: { studentInfo: StudentInfo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-1">
      <Label htmlFor="transcript-upload">Upload Transcript</Label>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full justify-center">
            Upload Transcript
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-semibold">Upload Transcript</DialogTitle>
             <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </DialogClose>
          </DialogHeader>
          <FileDropzone />
        </DialogContent>
      </Dialog>
    </div>
  );
}
