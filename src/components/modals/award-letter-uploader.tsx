
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '../pages/file-dropzone';

export function AwardLetterUploader() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add more</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-center text-lg font-normal text-muted-foreground">
            Upload Award Letters
          </DialogTitle>
        </DialogHeader>
        <FileDropzone />
      </DialogContent>
    </Dialog>
  );
}
