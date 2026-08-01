import { Dumbbell } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-white font-bold">
          <Dumbbell className="text-primary" size={20} /> FitCoach
        </div>
        <p className="text-text-muted text-sm">© 2026 FitCoach. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;