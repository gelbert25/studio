import Link from 'next/link';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="pb-4">
      <div className="container mx-auto px-4">
        <div className="glass py-8 px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Logo />
            <div className="flex gap-6 text-sm">
              <Link href="#about" className="text-foreground/80 hover:text-foreground transition-colors">About Us</Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-foreground/80 hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
            <p className="text-sm text-foreground/60">&copy; 2024 Express Routes Dispatch LLC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
