import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Welcome to VAST Navigator</h1>
        <p className="text-muted-foreground mt-1">Your central hub for managing student applications.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>Follow these steps to manage your applications efficiently.</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>Navigate to the <span className="font-semibold text-primary">Incoming Applications</span> page.</li>
            <li>Select a student to view their profile details.</li>
            <li>Upload transcripts for the selected student.</li>
            <li>Utilize the AI-powered tagging to organize documents.</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
