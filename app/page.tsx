import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Logo */}
      <section className="relative py-20 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8 fade-in flex justify-center">
            <Image 
              src="/logo.jpg" 
              alt="Revive Massage Logo" 
              width={400} 
              height={400}
              className="rounded-lg shadow-lg"
              priority
            />
          </div>
          <h1 className="text-5xl md:text-6xl mb-6 fade-in stagger-1" style={{ 
            fontFamily: 'Cormorant Garamond, serif',
            color: 'var(--charcoal)' 
          }}>
            Welcome to Revive Massage
          </h1>
          <p className="text-xl md:text-2xl mb-8 fade-in stagger-2" style={{ 
            color: 'var(--color-text-light)',
            fontWeight: 300 
          }}>
            Restore. Relax. Revive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in stagger-3">
            <Link 
              href="/contact" 
              className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              style={{ 
                backgroundColor: 'var(--sage-green)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(139, 157, 131, 0.3)'
              }}
            >
              Book Your Appointment
            </Link>
            <Link 
              href="/services" 
              className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              style={{ 
                backgroundColor: 'var(--dusty-rose)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(184, 145, 144, 0.3)'
              }}
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4" style={{ color: 'var(--sage-green)' }}>
              Personalized Care for Your Well-Being
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
              Offering various massage techniques from relaxation to therapeutic, tailoring each session to your needs to meet your personal goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {/* Card 1 */}
            <div className="text-center p-6 rounded-lg transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--warm-cream)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--sage-green)' }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Experienced Care</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                12 years of PTA experience combined with professional massage therapy training
              </p>
            </div>

            {/* Card 2 */}
            <div className="text-center p-6 rounded-lg transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--warm-cream)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--dusty-rose)' }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Tailored Sessions</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                Each massage is customized to your specific needs and personal wellness goals
              </p>
            </div>

            {/* Card 3 */}
            <div className="text-center p-6 rounded-lg transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: 'var(--warm-cream)' }}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--golden-yellow)' }}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Peaceful Environment</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                A tranquil space designed for your comfort and relaxation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Location Quick View */}
      <section className="section-padding" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-3xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl mb-4" style={{ color: 'var(--sage-green)' }}>Hours</h3>
              <div className="space-y-2" style={{ color: 'var(--color-text-light)' }}>
                <p><strong>Monday:</strong> 9:30 AM - 4:30 PM</p>
                <p><strong>Wednesday:</strong> 9:30 AM - 4:30 PM</p>
                <p><strong>Friday:</strong> 9:30 AM - 4:30 PM</p>
                <p className="pt-2 text-sm italic">Appointments available by request</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl mb-4" style={{ color: 'var(--sage-green)' }}>Location</h3>
              <div className="space-y-2" style={{ color: 'var(--color-text-light)' }}>
                <p>200 Deyarmond St.</p>
                <p>Mio, MI 48647</p>
                <a 
                  href="tel:231-373-0536" 
                  className="font-semibold hover:underline transition-colors"
                  style={{ 
                    color: 'var(--sage-green)',
                    textDecoration: 'underline'
                  }}
                >
                  Text: 231-373-0536
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding text-center" style={{ backgroundColor: 'var(--sage-green)' }}>
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-4xl text-white mb-6">Ready to Revive?</h2>
          <p className="text-xl text-white mb-8 opacity-90">
            Take the first step towards relaxation and wellness
          </p>
          <Link 
            href="/contact" 
            className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            style={{ 
              backgroundColor: 'white',
              color: 'var(--sage-green)',
              boxShadow: '0 4px 12px rgba(255, 255, 255, 0.5)'
            }}
          >
            Book Your Appointment Today
          </Link>
        </div>
      </section>
    </main>
  );
}