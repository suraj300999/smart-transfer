import { students, applications } from '@/lib/data';
import { notFound } from 'next/navigation';
import { TranscriptUploader } from '@/components/transcript-uploader';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UploadTranscriptPage({ params }: { params: { id: string } }) {
  const student = students.find((s) => s.id === params.id);
  const application = applications.find((a) => a.studentId === params.id);

  if (!student || !application) {
    notFound();
  }

  const studentInfo = {
    name: student.name,
    email: student.email,
    applicationId: application.id,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
            <Link href={`/applications/${params.id}`}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Link>
        </Button>
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Upload Transcripts</h1>
            <p className="text-muted-foreground mt-1">For {student.name} (ID: {application.id})</p>
        </div>
      </div>
      <TranscriptUploader studentInfo={studentInfo} />
    </div>
  );
}
