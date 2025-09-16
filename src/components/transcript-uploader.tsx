'use client';

import { useState, useRef, useCallback } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { tagTranscript } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, File as FileIcon, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

type StudentInfo = {
  name: string;
  email: string;
  applicationId: string;
};

type TaggingResult = {
  tags: string[];
  linkedToProfile: boolean;
};

type FileResult = {
  fileName: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  result?: TaggingResult;
  error?: string;
  progress: number;
};

export function TranscriptUploader({ studentInfo }: { studentInfo: StudentInfo }) {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<FileResult[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFiles = (newFiles: FileList | null) => {
    if (newFiles) {
      const addedFiles = Array.from(newFiles).filter(
        (file) => (file.type === 'application/pdf' || file.type.startsWith('image/'))
      );
      setFiles((prev) => [...prev, ...addedFiles]);
    }
  };

  const onDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };
  
  const readFileAsDataURL = (file: File, onProgress: (progress: number) => void): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.onprogress = (event) => {
            if (event.lengthComputable) {
                const progress = Math.round((event.loaded * 100) / event.total);
                onProgress(progress);
            }
        };
        reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      toast({ title: 'No files selected', description: 'Please select transcripts to upload.', variant: 'destructive' });
      return;
    }
    setIsSubmitting(true);
    
    const initialResults: FileResult[] = files.map(file => ({ fileName: file.name, status: 'pending', progress: 0 }));
    setResults(initialResults);

    const promises = files.map(async (file, index) => {
      try {
        setResults(prev => prev.map((r, i) => i === index ? { ...r, status: 'processing', progress: 0 } : r));
        
        const updateProgress = (progress: number) => {
          setResults(prev => prev.map((r, i) => i === index ? { ...r, progress } : r));
        };
        
        const dataUri = await readFileAsDataURL(file, updateProgress);
        const result = await tagTranscript(studentInfo.name, studentInfo.email, studentInfo.applicationId, dataUri);

        setResults(prev => prev.map((r, i) => i === index ? { ...r, status: 'success', result, progress: 100 } : r));
      } catch (error) {
        setResults(prev => prev.map((r, i) => i === index ? { ...r, status: 'error', error: 'Failed to process', progress: 100 } : r));
      }
    });

    await Promise.all(promises);

    setIsSubmitting(false);
    setFiles([]);
    toast({ title: 'Processing Complete', description: 'Transcripts have been analyzed and tagged.' });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Transcripts</CardTitle>
        <CardDescription>Upload PDF or image files. You can add multiple files.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div 
          className={cn(
            "flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
            isDragging ? "border-primary bg-muted" : "border-border hover:border-primary/50"
          )}
          onClick={() => fileInputRef.current?.click()}
          onDragEnter={onDragEnter}
          onDragOver={onDragEnter}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          <UploadCloud className="w-12 h-12 text-muted-foreground" />
          <p className="mt-4 font-semibold">Click to browse or drag & drop</p>
          <p className="text-sm text-muted-foreground">PDF, PNG, JPG accepted</p>
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden" 
            multiple 
            accept="application/pdf,image/png,image/jpeg"
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
          />
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium">Selected Files:</h3>
            <ul className="space-y-2">
              {files.map((file, index) => (
                <li key={index} className="flex items-center justify-between p-2 border rounded-md bg-muted/50">
                  <div className="flex items-center gap-3">
                    <FileIcon className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{file.name}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {results.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium">Tagging Results:</h3>
             <ul className="space-y-4">
              {results.map((item, index) => (
                <li key={index} className="p-3 border rounded-md">
                   <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">{item.fileName}</p>
                      {item.status === 'success' && <Badge variant="default">Success</Badge>}
                      {item.status === 'error' && <Badge variant="destructive">Error</Badge>}
                      {item.status === 'processing' && <Badge variant="secondary">Processing</Badge>}
                   </div>
                  {item.status === 'processing' && <Progress value={item.progress} className="h-2" />}
                  {item.status === 'success' && item.result && (
                     <div className="flex flex-wrap gap-2 mt-2">
                      {item.result.tags.map(tag => <Badge key={tag} variant="outline">{tag}</Badge>)}
                     </div>
                  )}
                  {item.status === 'error' && <p className="text-sm text-destructive mt-1">{item.error}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isSubmitting}>Add More</Button>
          <Button 
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleSubmit} 
            disabled={isSubmitting || files.length === 0}
          >
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Submit Transcript{files.length > 1 ? 's' : ''}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
