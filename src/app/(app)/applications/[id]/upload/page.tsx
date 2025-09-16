import { getStudentById, getApplicationByStudentId, getTranscriptByStudentId } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TranscriptViewer } from '@/components/transcript-viewer';
import { FileDropzone } from '@/components/file-dropzone';

export default function UploadTranscriptPage({ params }: { params: { id: string } }) {
  const student = getStudentById(params.id);
  const application = getApplicationByStudentId(params.id);
  const transcript = getTranscriptByStudentId(params.id);

  if (!student || !application) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
            <Link href={`/applications`}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <div>
            <h1 className="text-xl font-bold tracking-tight text-muted-foreground">
                <Link href="/applications" className="hover:underline">Incoming Application</Link>
                <span className="mx-2">&gt;</span>
                <span className="text-foreground">{student.name}</span>
            </h1>
        </div>
      </div>

      <div className="bg-card border rounded-lg p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <Label htmlFor="school-name">High School Name</Label>
            <Input id="school-name" placeholder="High School Name" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="international">International</Label>
            <Select defaultValue="no">
              <SelectTrigger id="international">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no">No</SelectItem>
                <SelectItem value="yes">Yes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="affinity">Affinity</Label>
            <Select defaultValue="counselor">
              <SelectTrigger id="affinity">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="counselor">Admissions Counselor</SelectItem>
                <SelectItem value="alumni">Alumni</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {transcript ? (
          <TranscriptViewer transcript={transcript} />
        ) : (
          <div className="text-center py-8">
              <h2 className="text-lg font-semibold text-primary mb-4">Upload Award Letters</h2>
              <FileDropzone />
          </div>
        )}
      </div>
    </div>
  );
}
