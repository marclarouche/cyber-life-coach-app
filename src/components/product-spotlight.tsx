import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "product-nomad",
    title: "Digital Nomad Guide",
    description: "Secure your digital life while traveling the world. Learn to protect your data on public Wi-Fi, manage international accounts, and more.",
    link: "/products/digital-nomad"
  },
  {
    id: "product-nonprofit",
    title: "Nonprofit Security Kit",
    description: "Protect your organization's sensitive donor and operational data. Essential cybersecurity practices for nonprofits of all sizes.",
    link: "/products/nonprofit"
  },
  {
    id: "product-retiree",
    title: "Retiree's Safety Manual",
    description: "Navigate the digital world with confidence. Avoid common scams, protect your financial information, and stay connected securely.",
    link: "/products/retiree"
  },
  {
    id: "product-journalist",
    title: "Journalist's Privacy Shield",
    description: "Safeguard your sources, research, and communications. Advanced privacy techniques for journalists in the digital age.",
    link: "/products/journalist"
  }
];

export default function ProductSpotlight() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id);
  };

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline tracking-tight">
            Tailored Security Guides
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            No matter your walk of life, your digital security is paramount. Find the guide that fits your unique needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const image = getImage(product.id);
            return (
              <Card key={product.id} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-primary/20">
                {image && (
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{product.title}</CardTitle>
                  <CardDescription className="h-20">{product.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button asChild variant="secondary" className="w-full">
                    <a href={product.link}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
