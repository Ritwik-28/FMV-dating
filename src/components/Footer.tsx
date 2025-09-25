import { Coffee, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-warm-brown text-cream py-12">
      <div className="container-custom">
        <div className="text-center">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <Coffee className="w-6 h-6 text-pastel-pink" />
            <h3 className="text-xl font-semibold">Sunset Café</h3>
          </div>

          {/* Legal Links */}
          <nav className="mb-8" aria-label="Legal navigation">
            <ul className="flex flex-wrap justify-center gap-6 text-sm">
              <li>
                <a 
                  href="/privacy-policy" 
                  className="hover:text-pastel-pink transition-colors focus:outline-none focus:underline"
                  rel="noopener"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="/terms-of-service" 
                  className="hover:text-pastel-pink transition-colors focus:outline-none focus:underline"
                  rel="noopener"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a 
                  href="/contact" 
                  className="hover:text-pastel-pink transition-colors focus:outline-none focus:underline"
                  rel="noopener"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </nav>

          {/* Copyright */}
          <div className="border-t border-cream/20 pt-6">
            <p className="text-sm opacity-80 flex items-center justify-center gap-1">
              © {currentYear} Lila Games. All rights reserved. Made with{' '}
              <Heart className="w-4 h-4 text-pastel-pink fill-current animate-pulse" />
              {' '}for storytelling.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}