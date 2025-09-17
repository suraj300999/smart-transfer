// This is a placeholder for the Session Form component.
// We will build this out in the next steps.
'use client';

import type { HydratedSession } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export function SessionForm({ session }: { session?: HydratedSession }) {
  const isEditMode = !!session;

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/sessions">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold tracking-tight">
                    {isEditMode ? 'Edit Session' : 'Create New Session'}
                </h1>
            </div>
             <div className="flex items-center gap-2">
                <Button variant="outline" asChild>
                    <Link href="/sessions">Cancel</Link>
                </Button>
                <Button>{isEditMode ? 'Save Changes' : 'Create Session'}</Button>
             </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Session Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Session Title</Label>
                        <Input id="title" placeholder="e.g., U14s Tuesday Practice" defaultValue={session?.title} />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">Date</Label>
                            <Input id="date" type="date" defaultValue={session?.date ? session.date.split('T')[0] : ''} />
                        </div>
                     </div>
                    <div className="space-y-2">
                        <Label htmlFor="objective">Objective / Focus</Label>
                        <Textarea id="objective" placeholder="e.g., Focus on dribbling under pressure" defaultValue={session?.objective} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Drills</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-muted-foreground py-8">Drill selection will be implemented here.</p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
