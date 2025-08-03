import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold", className)}>
      <Image 
        src="/file/logo.png"
        alt="Express Routes Dispatch LLC Logo" 
        width={40} 
        height={40}
        className="rounded-lg"
      />
      <span className="text-foreground font-headline">Express Routes Dispatch LLC</span>
    </div>
  );
}
