import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-auto" style={{ borderColor: 'var(--sage-green)' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl mb-4" style={{ 
              fontFamily: 'Cormorant Garamond, serif',
              color: 'var(--sage-green)' 
            }}>
              REVIVE Massage
            </h3>
            <p style={{ color: 'var(--color-text-light)' }} className="text-sm leading-relaxed">
              Offering various massage techniques from relaxation to therapeutic, tailoring each session to your needs.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--charcoal)' }}>Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/about" 
                  className="text-sm transition-colors"
                  style={{ color: 'var(--color-text-light)' }}
                >
                  About Maggie
                </Link>
              </li>
              <li>
                <Link 
                  href="/services" 
                  className="text-sm transition-colors"
                  style={{ color: 'var(--color-text-light)' }}
                >
                  Services & Pricing
                </Link>
              </li>
              <li>
                <Link 
                  href="/faq" 
                  className="text-sm transition-colors"
                  style={{ color: 'var(--color-text-light)' }}
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link 
                  href="/reviews" 
                  className="text-sm transition-colors"
                  style={{ color: 'var(--color-text-light)' }}
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-sm transition-colors"
                  style={{ color: 'var(--color-text-light)' }}
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--charcoal)' }}>Contact</h4>
            <div className="space-y-3 text-sm" style={{ color: 'var(--color-text-light)' }}>
              <p>200 Deyarmond St.<br/>Mio, MI 48647</p>
              <p>Phone: <a href="tel:231-373-0536" className="hover:underline">231-373-0536</a></p>
              <p>Email: <span className="italic">info@revivemassage.com</span></p>
              <div className="pt-2">
                <a 
                  href="https://www.facebook.com/profile.php?id=61573097220255" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors"
                  style={{ color: 'var(--sage-green)' }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Follow on Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="pt-8 border-t text-center text-sm" style={{ 
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-light)' 
        }}>
          <p>&copy; {new Date().getFullYear()} Revive Massage. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}