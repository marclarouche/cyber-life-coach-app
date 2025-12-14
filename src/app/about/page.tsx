import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto py-16 px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">About CyberLifeCoach</h1>
          <p className="mt-6 text-xl text-muted-foreground">
            A Veteran-Owned Business Committed to Your Digital Security.
          </p>
          <div className="mt-8 space-y-4 text-lg text-foreground/80">
            <p>
              CyberLifeCoach was founded on the principles of integrity, service, and security. After years of service in national security, our founder recognized a critical gap: everyday individuals, families, and small businesses were left vulnerable in the increasingly complex digital landscape.
            </p>
            <p>
              Our mission is to bridge that gap. We translate complex cybersecurity concepts into practical, accessible knowledge and tools that empower you to take control of your digital life. We believe that everyone has the right to privacy and security online.
            </p>
          </div>
        </div>
        <div className="aspect-square relative rounded-xl overflow-hidden shadow-2xl">
            <Image 
                src="https://picsum.photos/seed/founder/800/800" 
                alt="CyberLifeCoach Founder"
                fill
                className="object-cover"
                data-ai-hint="business person portrait"
            />
        </div>
      </div>
    </div>
  );
}
