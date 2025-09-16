'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FileDropzone } from './file-dropzone';
import { Label } from './ui/label';

export function TranscriptUploader() {
  return (
    <div className="space-y-1">
        <Label htmlFor="transcript-upload">Upload Transcript(s)</Label>
        <div className="flex items-center gap-2">
            <div className="w-full">
                {/* This could be a select dropdown for existing files */}
                <Button variant="outline" className="w-full justify-start text-muted-foreground">
                    Select a file
                </Button>
            </div>
            <Dialog>
            <DialogTrigger asChild>
                <Button>Add more</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle className="text-center text-lg font-normal text-muted-foreground">
                        Upload Transcript
                    </DialogTitle>
                </DialogHeader>
                <FileDropzone />
            </DialogContent>
            </Dialog>
        </div>
    </div>
  );
}
