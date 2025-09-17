
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

function StatCard({ value, label }: { value: string; label: string }) {
    return (
        <Card className="text-center p-6 bg-accent/10 border-accent/20">
            <p className="text-4xl font-bold text-accent">{value}</p>
            <p className="text-sm text-accent-foreground/80 mt-2">{label}</p>
        </Card>
    );
}

export default function HomePage() {
  const cookieStore = cookies();
  const authToken = cookieStore.get('auth_token');

  if (authToken) {
    redirect('/applications');
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/20">
      <div className="container mx-auto p-8 space-y-8 bg-background rounded-lg shadow-xl max-w-6xl">
        <header>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Virtue Analytics Smart Transcripts (VAST)</h1>
          <p className="text-lg text-muted-foreground mt-1">An AI-powered tool to evaluate transcripts and map course credits in seconds</p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <p className="text-base leading-relaxed">
              The manual evaluation of transcripts is a major hurdle in higher education admissions, costing staff hundreds of hours weekly. This laborious process slows down decision-making and diverts attention from meaningful student interactions. Recognizing that speed, accuracy, and an exceptional student experience are non-negotiable today, Virtue Analytics Smart Transcripts (VAST) employs AI to revolutionize transcript and credit evaluation. By automating this process, we reduce processing time by up to 70%, empowering your teams to focus on their core mission, effectively enrolling and supporting students.
            </p>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Stop wasting hours manually parsing transcripts</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <StatCard value="100+" label="of hours saved in manually parsing transcripts" />
                <StatCard value="98%" label="clean, structured data using AI." />
                <StatCard value="3x" label="Faster in evaluating transcripts" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 flex items-center justify-center">
              <Image 
                  src="https://picsum.photos/seed/dashboard/600/400" 
                  alt="VAST Analytics Illustration"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover"
                  data-ai-hint="analytics dashboard"
              />
          </div>
        </div>
      </div>
    </div>
  );
}
