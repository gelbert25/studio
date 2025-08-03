import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="glass p-8 md:p-12 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="hero-content">
              <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 font-headline leading-tight">
                GET A QUOTE
              </h1>
              <p className="text-lg text-foreground/80 mb-8">
                Reliable, Efficient, and On-Time Freight Dispatching Services. We keep your wheels turning and your business moving forward.
              </p>
              <Button size="lg" asChild>
                <Link href="tel:8187700479">Call Now</Link>
              </Button>
            </div>
            <div className="hero-image rounded-xl overflow-hidden aspect-square">
              <Image
                src="https://placehold.co/1024x1024.png"
                alt="Freight dispatching"
                width={1024}
                height={1024}
                className="object-cover w-full h-full"
                data-ai-hint="logistics truck"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
