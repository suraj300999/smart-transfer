
import { getSessionById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Edit, Target, Calendar } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function SessionDetailPage({ params }: { params: { id: string } }) {
  const session = getSessionById(params.id);

  if (!session) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild>
                    <Link href="/sessions">
                        <ArrowLeft className="h-4 w-4" />
                        <span className="sr-only">Back to sessions</span>
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold tracking-tight">{session.title}</h1>
            </div>
            <Button asChild>
                <Link href={`/sessions/${session.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                </Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="mb-6">
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="flex items-center gap-3">
                    <Calendar className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Date</p>
                        <p className="font-semibold">{format(new Date(session.date), 'EEEE, MMMM d, yyyy')}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Clock className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Total Duration</p>
                        <p className="font-semibold">{session.totalDuration} minutes</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Target className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-muted-foreground">Objective</p>
                        <p className="font-semibold">{session.objective}</p>
                    </div>
                </div>
            </CardContent>
          </Card>
          
          <div className="space-y-6">
            <h2 className="text-xl font-semibold tracking-tight">Practice Plan</h2>
            {session.drills.map((drill, index) => (
              <Card key={drill.id}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{index + 1}. {drill.name}</CardTitle>
                        <div className="flex items-center gap-4">
                             <Badge variant="secondary">{drill.category}</Badge>
                             <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                                <Clock className="h-4 w-4" />
                                <span>{drill.duration} min</span>
                             </div>
                        </div>
                    </div>
                </CardHeader>
                <Separator />
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">{drill.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
