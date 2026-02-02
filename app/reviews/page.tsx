export default function Reviews() {
    return (
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-16 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-5xl mb-4" style={{ color: 'var(--sage-green)' }}>
              Client Reviews
            </h1>
            <div className="w-24 h-1 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
            <p className="text-xl" style={{ color: 'var(--color-text-light)' }}>
              Hear from our valued clients
            </p>
          </div>
        </section>
  
        {/* Reviews Placeholder */}
        <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Placeholder Card 1 */}
              <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--sage-green)' }}>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" style={{ color: 'var(--golden-yellow)' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="italic mb-4" style={{ color: 'var(--color-text-light)' }}>
                  "Testimonial placeholder - Amazing experience and very professional service. I felt completely relaxed and my back pain has improved significantly."
                </p>
                <p className="font-semibold" style={{ color: 'var(--charcoal)' }}>- Client Name</p>
              </div>
  
              {/* Placeholder Card 2 */}
              <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--dusty-rose)' }}>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" style={{ color: 'var(--golden-yellow)' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="italic mb-4" style={{ color: 'var(--color-text-light)' }}>
                  "Testimonial placeholder - Maggie is incredibly skilled and knowledgeable. She took the time to understand my needs and created a personalized treatment plan."
                </p>
                <p className="font-semibold" style={{ color: 'var(--charcoal)' }}>- Client Name</p>
              </div>
  
              {/* Placeholder Card 3 */}
              <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--sage-green)' }}>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" style={{ color: 'var(--golden-yellow)' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="italic mb-4" style={{ color: 'var(--color-text-light)' }}>
                  "Testimonial placeholder - The atmosphere is so peaceful and calming. I always leave feeling refreshed and rejuvenated. Highly recommend!"
                </p>
                <p className="font-semibold" style={{ color: 'var(--charcoal)' }}>- Client Name</p>
              </div>
  
              {/* Placeholder Card 4 */}
              <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--dusty-rose)' }}>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" style={{ color: 'var(--golden-yellow)' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="italic mb-4" style={{ color: 'var(--color-text-light)' }}>
                  "Testimonial placeholder - Best massage I've ever had! Maggie really knows what she's doing and made me feel completely comfortable throughout."
                </p>
                <p className="font-semibold" style={{ color: 'var(--charcoal)' }}>- Client Name</p>
              </div>
            </div>
  
            {/* Coming Soon Notice */}
            <div className="text-center p-8 rounded-lg" style={{ backgroundColor: 'var(--warm-cream)' }}>
              <svg className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--sage-green)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <h3 className="text-2xl mb-3" style={{ color: 'var(--charcoal)' }}>More Reviews Coming Soon!</h3>
              <p className="text-lg mb-4" style={{ color: 'var(--color-text-light)' }}>
                Real testimonials from our clients will be added here. In the meantime, feel free to check out our Facebook page for reviews and updates.
              </p>
              <a 
                href="https://www.facebook.com/profile.php?id=61573097220255" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-full font-semibold transition-all duration-300"
                style={{ 
                    backgroundColor: 'var(--sage-green)',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(139, 157, 131, 0.3)'
                }}
                >
                Visit Our Facebook Page
            </a>
            </div>
          </div>
        </section>
  
        {/* CTA Section */}
        <section className="section-padding text-center" style={{ backgroundColor: 'var(--sage-green)' }}>
          <div className="container mx-auto max-w-2xl">
            <h2 className="text-4xl text-white mb-6">Experience the Difference</h2>
            <p className="text-xl text-white mb-8 opacity-90">
              Book your appointment and discover personalized wellness care
            </p>
            <a 
                href="/contact" 
                className="inline-block px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ 
                    backgroundColor: 'white',
                    color: 'var(--sage-green)',
                    boxShadow: '0 4px 12px rgba(255, 255, 255, 0.5)'
                }}
                >
                Schedule Your Session
           </a>
          </div>
        </section>
      </main>
    );
  }