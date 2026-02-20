
import PoemGenerator from '@/components/PoemGenerator';
import { Leaf } from 'lucide-react';
import { CurrentYear } from '@/components/CurrentYear';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <header className="w-full border-b border-primary/10 py-4 backdrop-blur-sm bg-background/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <Leaf className="w-6 h-6 text-primary group-hover:rotate-12 transition-transform" />
            <span className="font-headline font-bold text-xl tracking-tight text-accent">Picture Poet</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-sm font-medium text-accent/70 hover:text-accent transition-colors">Gallery</a>
            <a href="#" className="text-sm font-medium text-accent/70 hover:text-accent transition-colors">Our Ethos</a>
            <a href="#" className="text-sm font-medium text-accent/70 hover:text-accent transition-colors">Journal</a>
          </nav>
          <div className="flex items-center">
            <button className="text-sm font-medium bg-accent text-white px-4 py-2 rounded-full hover:bg-accent/90 transition-all">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <section className="w-full py-12 md:py-24">
        <PoemGenerator />
      </section>

      <footer className="w-full py-12 bg-accent/5 border-t border-primary/10 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-primary" />
              <span className="font-headline font-bold text-lg text-accent">Picture Poet</span>
            </div>
            <p className="text-sm text-muted-foreground italic">Preserving moments in verse.</p>
          </div>
          
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
            <a href="#" className="hover:text-primary">Support</a>
          </div>

          <p className="text-xs text-muted-foreground/50">
            © <CurrentYear /> Picture Poet. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
