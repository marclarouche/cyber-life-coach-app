import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AssessmentsPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">Our Assessments</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Discover your vulnerabilities before they're exploited. Our comprehensive assessments provide a clear picture of your digital security posture.
        </p>
      </div>

      <div className="mt-16 max-w-5xl mx-auto">
         <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl">Free Privacy Score Assessment</CardTitle>
                <CardDescription>A 15-minute assessment to calculate your personal privacy score and identify key areas for improvement.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-6">This foundational assessment covers your online habits, device security, and data privacy settings. You'll receive a personalized report with actionable steps to enhance your security immediately.</p>
                <Button size="lg">Start Free Assessment</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
