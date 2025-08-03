import { Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold text-primary-foreground", className)}>
      <div className="bg-primary-foreground/20 p-2 rounded-lg">
        <Rocket className="h-6 w-6 text-primary" />
      </div>
      <span className="text-foreground font-headline">Dispatch Dynamics</span>
    </div>
  );
}
