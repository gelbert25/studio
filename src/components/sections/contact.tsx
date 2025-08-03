import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

const contactInfo = [
  { icon: <Mail className="w-6 h-6 text-primary" />, title: 'Email', value: 'sebastiangheorghee@gmail.com' },
  { icon: <Phone className="w-6 h-6 text-primary" />, title: 'Phone', value: '(818)770-0479' },
  { icon: <Clock className="w-6 h-6 text-primary" />, title: 'Business Hours', value: 'Mon-Fri: 9AM-6PM' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">Get In Touch</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="glass p-8">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="form-group">
                  <Input type="text" id="name" name="name" placeholder="Full Name" required className="bg-background/80" />
                </div>
                <div className="form-group">
                  <Input type="email" id="email" name="email" placeholder="Email Address" required className="bg-background/80"/>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="form-group">
                    <Input type="tel" id="phone" name="phone" placeholder="Phone Number" className="bg-background/80" />
                </div>
                <div className="form-group">
                  <Input type="text" id="subject" name="subject" placeholder="Subject" className="bg-background/80"/>
                </div>
              </div>
              <div className="form-group">
                <Textarea id="message" name="message" placeholder="Tell us about your project..." required rows={5} className="bg-background/80"/>
              </div>
              <Button type="submit" size="lg" className="w-full">Send Message</Button>
            </form>
          </Card>

          <div className="space-y-8">
             {contactInfo.map((item, index) => (
                <Card key={index} className="glass p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">{item.icon}</div>
                        <div>
                            <h4 className="font-bold text-lg">{item.title}</h4>
                            <p className="text-foreground/80">{item.value}</p>
                        </div>
                    </div>
                </Card>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
