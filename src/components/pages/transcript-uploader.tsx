
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { FileDropzone } from './file-dropzone';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function TranscriptUploader() {
  return (
    <div className="space-y-1">
      <Label htmlFor="transcript-upload">Upload Transcript</Label>
      <div className="flex items-center gap-2">
        <Select defaultValue="transcript-1">
          <SelectTrigger id="transcript-upload">
            <SelectValue placeholder="Select a file" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="transcript-1">Transcript_Lindsey_Emily</SelectItem>
            <SelectItem value="transcript-2">2025-08-19 at 4.12.59 PM.jpeg</SelectItem>
            <SelectItem value="transcript-3">Resume (5).pdf (5 analyses)</SelectItem>
            <SelectItem value="transcript-4">Transcript - Official Final - Allen</SelectItem>
            <SelectItem value="transcript-5">HS Transcript - Official Final</SelectItem>
          </SelectContent>
        </Select>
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
