import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const courses = [
    { title: "Cybersecurity Fundamentals", description: "Learn the basics of digital security, from creating strong passwords to recognizing phishing attempts.", level: "Beginner" },
    { title: "Advanced Network Defense", description: "A deep dive into network security protocols, intrusion detection, and firewall configuration.", level: "Advanced" },
    { title: "Privacy in the Digital Age", description: "Master the tools and techniques to protect your personal information online, including VPNs, encryption, and anonymous browsing.", level: "Intermediate" },
];

export default function CoursesPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">Course Catalog</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Knowledge is your best defense. Our courses are designed by industry experts to equip you with practical, real-world skills.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {courses.map(course => (
            <Card key={course.title} className="flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                        <Badge variant={course.level === 'Beginner' ? 'secondary' : 'default'}>{course.level}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{course.description}</p>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
