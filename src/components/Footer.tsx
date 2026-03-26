import { Hammer } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-dark-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600/20">
              <Hammer className="h-4.5 w-4.5 text-brand-400" />
            </div>
            <span className="text-base font-bold text-white">
              Handyman Nextdoor
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-dark-400">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors">
              Testimonials
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          {/* Copy */}
          <p className="text-sm text-dark-600">
            &copy; {new Date().getFullYear()} Handyman Nextdoor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
