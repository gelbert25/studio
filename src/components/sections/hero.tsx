"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-6">
            Efficient, Reliable Dispatch Services
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 mb-10">
            Stay on track with our AI-powered logistics and route optimization.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
                <a href="tel:8187700479">
                    <Phone className="mr-2 h-5 w-5" />
                    Call (818) 770-0479
                </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="#services">Our Services</Link>
            </Button>
          </div>
        </div>
        <div className="mt-16">
            <Image 
                src="/file/freight-dispatching.png"
                alt="Freight Dispatching"
                width={1200}
                height={600}
                className="rounded-xl shadow-2xl mx-auto"
                data-ai-hint="freight dispatching"
            />
        </div>
      </div>
    </section>
  );
}
