import { Card, CardContent } from '@/components/ui/card';
import { Award, Briefcase, Mail, Smile } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { icon: <Briefcase className="w-8 h-8 text-primary" />, value: '150+', label: 'Projects Completed' },
  { icon: <Smile className="w-8 h-8 text-primary" />, value: '50+', label: 'Happy Clients' },
  { icon: <Award className="w-8 h-8 text-primary" />, value: '3', label: 'Years Experience' },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-headline">About Our Vision</h2>
            <div className="space-y-4 text-foreground/80">
              <p>We believe in creating digital experiences that feel natural and intuitive. Our glass morphism design philosophy combines transparency, depth, and subtle animations to create interfaces that users love to interact with.</p>
              <p>Founded in 2024, our team of designers and developers are passionate about pushing the boundaries of web design while maintaining accessibility and performance standards.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              {stats.map((stat, index) => (
                <Card key={index} className="glass text-center p-6">
                  <div className="flex justify-center mb-3">{stat.icon}</div>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-foreground/70">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <Card className="glass p-6">
              <CardContent className="text-center p-0">
                <Image
                  src="https://placehold.co/300x300.png"
                  alt="Sebastian Gheorghe"
                  width={300}
                  height={300}
                  className="rounded-full w-32 h-32 mx-auto mb-4 border-4 border-primary/20"
                  data-ai-hint="professional portrait"
                />
                <h3 className="text-xl font-bold">Sebastian Gheorghe</h3>
                <p className="text-primary font-medium mb-3">CEO & Founder</p>
                <p className="text-sm text-foreground/70 mb-4">
                  Led by CEO Sebastian Gheorghe, we provide fast, reliable dispatch solutions for carriers and owner-operators nationwide.
                </p>
                <div className="flex justify-center gap-4">
                  <a href="mailto:sebastiangheorghee@gmail.com" className="text-foreground/60 hover:text-primary transition-colors">
                    <Mail />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
