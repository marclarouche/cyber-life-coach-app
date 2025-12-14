import ProductSpotlight from "@/components/product-spotlight";

export default function ProductsPage() {
  return (
    <div>
        <div className="container mx-auto py-12 px-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">Our Products</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our full range of security guides and toolkits, designed for your specific needs.
            </p>
        </div>
      <ProductSpotlight />
    </div>
  );
}
