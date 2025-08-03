import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plane, Ship, Train, Truck, Bot, Rocket } from 'lucide-react';

const features = [
  {
    icon: <Plane className="w-8 h-8 text-primary" />,
    title: 'Aircraft',
    description: 'We specialize in aircraft dispatch solutions for cargo, charter, and scheduled air transport. Whether domestic or international, we coordinate every flight with precision and speed.',
    image: { src: "https://placehold.co/500x300.png", hint: "aircraft cargo" }
  },
  {
    icon: <Ship className="w-8 h-8 text-primary" />,
    title: 'Ferry',
    description: 'Our ferry dispatch service keeps your operations moving across the water with precision and care. We handle logistics, scheduling, and coordination so every trip runs like clockwork.',
    image: { src: "https://placehold.co/500x300.png", hint: "ferry ship" }
  },
  {
    icon: <Train className="w-8 h-8 text-primary" />,
    title: 'Railroads',
    description: 'Specializing in rail freight logistics, we offer dependable and efficient train-based transport for businesses that need to move bulk goods the smart way.',
    image: { src: "https://placehold.co/500x300.png", hint: "freight train" }
  },
  {
    icon: <Truck className="w-8 h-8 text-primary" />,
    title: 'Motor Vehicle',
    description: 'Keep your deliveries moving with our trusted motor vehicle dispatch fleet. We specialize in on-time transport, route coordination, and dedicated driver support.',
    image: { src: "https://placehold.co/500x300.png", hint: "truck fleet" }
  },
  {
    icon: <Bot className="w-8 h-8 text-primary" />,
    title: 'Drones & Robots',
    description: 'Welcome to the future of dispatching. We use advanced robotics and drone technology to move your goods faster, safer, and smarter.',
    image: { src: "https://placehold.co/500x300.png", hint: "delivery drone" }
  },
  {
    icon: <Rocket className="w-8 h-8 text-primary" />,
    title: 'Rockets',
    description: 'Let ROCKET handle your logistics with speed, precision, and 24/7 reliability. Whether it\'s freight, drivers, or last-minute runs — we dispatch with purpose.',
    image: { src: "https://placehold.co/500x300.png", hint: "space rocket" }
  }
];

export default function Features() {
  return (
    <section id="services" className="py-20 md:py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">Our Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="glass overflow-hidden flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-4">
                <div className="bg-primary/10 p-3 rounded-lg">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-foreground/80 mb-4 flex-grow">{feature.description}</p>
                <div className="aspect-video rounded-lg overflow-hidden mt-auto">
                    <Image
                        src={feature.image.src}
                        alt={feature.title}
                        width={500}
                        height={300}
                        className="object-cover w-full h-full"
                        data-ai-hint={feature.image.hint}
                    />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
