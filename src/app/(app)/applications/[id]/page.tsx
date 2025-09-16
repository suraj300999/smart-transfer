
import { use } from 'react';
import { getStudentById, getApplicationByStudentId } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import Link from 'next/link';

export default function StudentProfilePage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const student = getStudentById(params.id);
  const application = getApplicationByStudentId(params.id);

  if (!student || !application) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">{student.name}</h1>
        <p className="text-muted-foreground mt-1">Application ID: {application.id}</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Student Profile</CardTitle>
          <CardDescription>Detailed information about the applicant.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center">
            <p className="w-32 text-muted-foreground">Name</p>
            <p className="font-medium">{student.name}</p>
          </div>
          <div className="flex items-center">
            <p className="w-32 text-muted-foreground">Email</p>
            <p className="font-medium">{student.email}</p>
          </div>
          <div className="flex items-center">
            <p className="w-32 text-muted-foreground">Application ID</p>
            <p className="font-medium">{application.id}</p>
          </div>
           <div className="flex items-center">
            <p className="w-32 text-muted-foreground">Status</p>
            <p className="font-medium">{application.status}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href={`/applications/${student.id}/upload`}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Transcript(s)
          </Link>
        </Button>
      </div>
    </div>
  );
}
