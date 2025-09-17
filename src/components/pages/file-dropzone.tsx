
'use client';

import { AlertTriangle, CloudUpload } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';

type FileDropzoneProps = {
  title?: string;
}

export function FileDropzone({ title }: FileDropzoneProps) {
  return (
    <div className="space-y-4 py-8">
       {title && <h2 className="text-lg font-semibold text-primary mb-4 text-center">{title}</h2>}
      <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50">
        <CloudUpload className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 font-semibold text-primary">Click or drag your transcript file here</p>
        <p className="mt-1 text-sm text-muted-foreground">Supported formats: PDF, JPG, PNG</p>
        <p className="text-sm text-muted-foreground">Please ensure the file is clear and properly aligned.</p>
      </div>
      <Alert className="bg-orange-100 border-orange-200 text-orange-700">
        <AlertTriangle className="h-4 w-4 text-orange-500" />
        <AlertDescription>
          Please ensure the high school transcript includes at least 6 semesters.
        </AlertDescription>
      </Alert>
    </div>
  );
}
