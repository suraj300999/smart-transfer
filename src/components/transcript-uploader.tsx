'use client';

import { useState, useRef } from 'react';
import type { ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { X, File as FileIcon, ChevronDown } from 'lucide-react';
import { Label } from './ui/label';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

type StudentInfo = {
  name: string;
  email: string;
  applicationId: string;
};

type UploadedFile = {
  name: string;
  analysis?: string;
  date: string;
}

const initialFiles: UploadedFile[] = [
    { name: '2025-08-19 at 4.12.59 PM.jpeg', date: '2025-08-19' },
    { name: 'Resume (5).pdf', analysis: '5 analyses', date: '2025-08-20' },
    { name: 'Transcript - Official Final - Allen', date: '2025-08-21' },
    { name: 'HS Transcript - Official Final', date: '2025-08-22' },
];

export function TranscriptUploader({ studentInfo }: { studentInfo: StudentInfo }) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>(initialFiles);
  const [selectedFile, setSelectedFile] = useState<UploadedFile>(initialFiles[0]);
  const [isOpen, setIsOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newFile: UploadedFile = {
        name: file.name,
        date: new Date().toISOString().split('T')[0],
      };
      setUploadedFiles(prev => [...prev, newFile]);
      setSelectedFile(newFile);
      toast({ title: 'File added', description: `${file.name} has been added.` });
    }
  };

  const removeFile = (e: React.MouseEvent, fileName: string) => {
    e.stopPropagation();
    setUploadedFiles(prev => prev.filter(f => f.name !== fileName));
    if (selectedFile.name === fileName && uploadedFiles.length > 1) {
      setSelectedFile(uploadedFiles.filter(f => f.name !== fileName)[0]);
    } else if (uploadedFiles.length <= 1) {
      // @ts-ignore
      setSelectedFile(null);
    }
  };

  return (
    <div className="space-y-1">
      <Label htmlFor="transcript-upload">Upload Transcript</Label>
      <div className="flex items-center gap-2">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <span>{selectedFile?.name || 'Select a file'}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
            <ul className="py-1">
              {uploadedFiles.map((file) => (
                <li 
                    key={file.name} 
                    className="flex items-center justify-between px-3 py-2 hover:bg-muted cursor-pointer text-sm"
                    onClick={() => {
                        setSelectedFile(file);
                        setIsOpen(false);
                    }}
                >
                  <div className="truncate">
                    <span>{file.name}</span>
                    {file.analysis && <span className="text-muted-foreground ml-2">({file.analysis})</span>}
                  </div>
                  <button onClick={(e) => removeFile(e, file.name)} className="ml-2 text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>

        <Button onClick={() => fileInputRef.current?.click()}>Add more</Button>
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
