import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-900/60 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            CyberShield AI is an educational platform that helps students and everyday internet users recognise online
            threats, protect their privacy and use the internet responsibly. All analyses on this site are clearly
            labelled educational demos.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/">Home</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/smartthreat">SmartThreat AI</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/kindness">Kindness Guardian</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/privacy">Privacy Shield</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/truthcheck">TruthCheck AI</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/academy">Cyber Academy</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/buddy">AI Cyber Buddy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-cyan-300">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/about">About</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="text-slate-400 transition-colors hover:text-cyan-300" to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CyberShield AI · Educational demo · Not a substitute for professional security advice
      </div>
    </footer>
  );
}
