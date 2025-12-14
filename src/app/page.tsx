import HeroSection from '@/components/hero-section';
import ProductSpotlight from '@/components/product-spotlight';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const ValueProposition = () => (
  <section className="py-16 sm:py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline tracking-tight">
            Empower Your Digital Life
          </h2>
          <p className="text-lg text-muted-foreground">
            In an era where digital threats are ever-present, CyberLifeCoach provides you with the knowledge and tools to navigate the online world securely. Our expert-led courses and personalized assessments are designed to build your cyber-resilience.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-primary" />
              <span className="font-medium">Personalized privacy scores</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-primary" />
              <span className="font-medium">Actionable security strategies</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-primary" />
              <span className="font-medium">Courses for all skill levels</span>
            </li>
          </ul>
        </div>
        <div className="p-8 bg-card rounded-xl">
          <Card className="border-2 border-primary shadow-2xl shadow-primary/20">
            <CardHeader>
              <CardTitle>Ready to Take Control?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Start with a free assessment to understand your current digital footprint and vulnerabilities.
              </p>
              <Button size="lg" className="w-full">
                Get Your Free Privacy Score
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </section>
);

const LegalDisclaimer = () => (
    <section className="py-12 bg-muted/20">
        <div className="container mx-auto px-4 text-center">
            <p className="text-xs text-muted-foreground">
                LEGAL DISCLAIMER: The information provided by CyberLifeCoach Pro on our website and through our services is for educational and informational purposes only. It is not intended as, and shall not be understood or construed as, legal, financial, tax, or any other professional advice. The information is not a substitute for advice from a professional who is aware of the facts and circumstances of your individual situation. We expressly recommend that you seek advice from a professional. Your use of our website and services does not create an attorney-client, financial advisor, or other professional-client relationship.
            </p>
        </div>
    </section>
);


export default function Home() {
  return (
    <>
      <HeroSection />
      <ValueProposition />
      <ProductSpotlight />
      <LegalDisclaimer />
    </>
  );
}
