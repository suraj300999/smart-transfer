
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getAllSessions } from '@/lib/data';
import { format } from 'date-fns';
import { PlusCircle, Clock, ListChecks } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function SessionsPage() {
  const sessions = getAllSessions();

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">My Sessions</h1>
          <Button asChild>
            <Link href="/sessions/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Session
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {sessions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((session) => (
              <Card key={session.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{session.title}</CardTitle>
                  <CardDescription>{format(new Date(session.date), 'EEEE, MMMM d, yyyy')}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground line-clamp-3">{session.objective}</p>
                </CardContent>
                <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
                   <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <ListChecks className="h-4 w-4" />
                            <span>{session.drills.length} Drills</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            <span>{session.totalDuration} min</span>
                        </div>
                   </div>
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/sessions/${session.id}`}>View</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">No Sessions Created Yet</h2>
            <p className="text-muted-foreground mt-2 mb-4">Get started by creating your first practice plan.</p>
            <Button asChild>
                <Link href="/sessions/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Session
                </Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
