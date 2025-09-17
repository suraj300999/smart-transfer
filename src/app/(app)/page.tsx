
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const stats = [
  { value: '100+', description: 'of hours saved in manually parsing transcripts' },
  { value: '98%', description: 'clean, structured data using AI.' },
  { value: '3x', description: 'Faster in evaluating transcripts' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header className="bg-primary text-primary-foreground py-6 px-8 rounded-lg">
        <h1 className="text-3xl font-bold">Virtue Analytics Smart Transcripts (VAST)</h1>
        <p className="text-lg text-primary-foreground/90 mt-1">
          An AI-powered tool to evaluate transcripts and map course credits in seconds
        </p>
      </header>
      
      <Card>
        <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                        The manual evaluation of transcripts is a major hurdle in higher education admissions, costing
                        staff hundreds of hours weekly. This laborious process slows down decision-making and diverts
                        attention from meaningful student interactions. Recognizing that speed, accuracy, and an
                        exceptional student experience are non-negotiable today, Virtue Analytics Smart Transcripts
                        (VAST) employs AI to revolutionize transcript and credit evaluation. By automating this process,
                        we reduce processing time by up to 70%, empowering your teams to focus on their core
                        mission, effectively enrolling and supporting students.
                    </p>
                </div>
                 <div className="flex items-center justify-center">
                    <Image
                      src="https://picsum.photos/seed/transcript-ai/600/400"
                      alt="AI evaluating transcripts"
                      width={600}
                      height={400}
                      className="rounded-lg object-cover"
                      data-ai-hint="data analysis abstract"
                    />
                </div>
            </div>

            <div className="mt-12">
                 <h2 className="text-2xl font-semibold text-center mb-8">Stop wasting hours manually parsing transcripts</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="border-2 border-accent/50 bg-accent/10 rounded-lg p-6 text-center">
                            <p className="text-4xl font-bold text-accent">{stat.value}</p>
                            <p className="text-muted-foreground mt-2">{stat.description}</p>
                        </div>
                    ))}
                </div>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
