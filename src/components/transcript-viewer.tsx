'use client';

import type { Transcript } from '@/lib/definitions';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TranscriptViewer({ transcript }: { transcript: Transcript | undefined }) {
  if (!transcript) {
    return <p>No transcript data available.</p>;
  }

  return (
    <div className="space-y-4">
      <Tabs defaultValue="completed-semesters">
        <TabsList className="border-b-0 gap-4">
          <TabsTrigger value="completed-semesters" className="data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 text-base">Completed Semesters</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex items-center justify-end text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Class Rank: {transcript.classRank}</span>
        <span className="mx-2">|</span>
        <span className="font-semibold text-foreground">Transcript GPA: {transcript.gpa}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {transcript.semesters.map(semester => (
            <Card key={semester.id} className="shadow-sm">
                <CardHeader className="bg-muted/50 p-3 flex-row items-center justify-between">
                    <CardTitle className="text-base font-semibold">{semester.name}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{semester.year}</span>
                        <ChevronUp className="h-4 w-4" />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y">
                        <div className="grid grid-cols-3 px-3 py-2 font-semibold bg-muted/20">
                           <div className="col-span-2">Course</div>
                           <div className="text-right">Grade</div>
                        </div>
                        {semester.courses.map(course => (
                            <div key={course.name} className="grid grid-cols-3 px-3 py-2 text-sm">
                                <div className={cn("col-span-2", course.isAp && "text-orange-500")}>
                                    {course.isAp ? `*${course.name}` : course.name}
                                </div>
                                <div className="text-right">{course.grade}</div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
