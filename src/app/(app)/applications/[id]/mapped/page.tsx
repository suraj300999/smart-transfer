
'use client';

import { use, useState } from 'react';
import { getStudentById, getApplicationByStudentId, getTranscriptByStudentId } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TranscriptViewer } from '@/components/pages/transcript-viewer';
import { TranscriptUploader } from '@/components/pages/transcript-uploader';
import { GradeSummaryTable } from '@/components/pages/grade-summary-table';
import { ShareReportDialog } from '@/components/modals/share-report-dialog';

export default function MappedTranscriptPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);

  const student = getStudentById(params.id);
  const application = getApplicationByStudentId(params.id);
  const transcript = getTranscriptByStudentId(params.id);

  if (!student || !application) {
    notFound();
  }
  
  const studentInfo = {
    name: student.name,
    email: student.email,
    applicationId: application.id,
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
            <Link href="/applications">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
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
            <TranscriptUploader />
          </div>
          
          <Tabs defaultValue="transcript">
              <div className="border-b flex items-center justify-between">
                  <TabsList>
                      <TabsTrigger value="transcript">Transcript</TabsTrigger>
                      <TabsTrigger value="map">Map</TabsTrigger>
                      <TabsTrigger value="recalculate">Recalculate</TabsTrigger>
                      <TabsTrigger value="result">Result</TabsTrigger>
                  </TabsList>
                  <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                          <Download className="mr-2 h-4 w-4" />
                          Export CSV
                      </Button>
                       <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <FileText className="mr-2 h-4 w-4" />
                          Download PDF
                      </Button>
                       <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700" onClick={() => setIsShareDialogOpen(true)}>
                          <Share2 className="mr-2 h-4 w-4" />
                          Share
                      </Button>
                  </div>
              </div>
              <TabsContent value="transcript" className="mt-6">
                  <TranscriptViewer transcript={transcript} />
              </TabsContent>
              <TabsContent value="map" className="mt-6">
                 <GradeSummaryTable />
              </TabsContent>
          </Tabs>

        </div>
          <footer className="bg-primary text-primary-foreground rounded-lg p-4 flex items-center justify-between mt-auto">
              <div className="text-xs">
                  <p>Created By: Org Admin, 9/10/2025, 5:17 PM</p>
                  <p>Last Modified By: Org Admin, 9/10/2025, 5:19 PM</p>
              </div>
              <Button variant="secondary">Next</Button>
          </footer>
      </div>
      <ShareReportDialog isOpen={isShareDialogOpen} onClose={() => setIsShareDialogOpen(false)} />
    </>
  );
}
