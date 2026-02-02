export default function Contact() {
    return (
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="py-16 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-5xl mb-4" style={{ color: 'var(--sage-green)' }}>
              Book Your Appointment
            </h1>
            <div className="w-24 h-1 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
            <p className="text-xl" style={{ color: 'var(--color-text-light)' }}>
              Take the first step towards wellness and relaxation
            </p>
          </div>
        </section>
  
        {/* Contact Information */}
        <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Details */}
              <div>
                <h2 className="text-3xl mb-8" style={{ color: 'var(--charcoal)' }}>
                  Get in Touch
                </h2>
                
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--sage-green)' }}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--charcoal)' }}>Phone</h3>
                      <a 
                        href="tel:231-373-0536" 
                        className="text-lg hover:underline"
                        style={{ color: 'var(--sage-green)' }}
                      >
                        231-373-0536
                      </a>
                      <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>
                        Call or text to schedule
                      </p>
                    </div>
                  </div>
  
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--dusty-rose)' }}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--charcoal)' }}>Email</h3>
                      <p className="text-lg italic" style={{ color: 'var(--color-text-light)' }}>
                        info@revivemassage.com
                      </p>
                      <p className="text-sm mt-1" style={{ color: 'var(--color-text-light)' }}>
                        Coming soon
                      </p>
                    </div>
                  </div>
  
                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--golden-yellow)' }}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--charcoal)' }}>Location</h3>
                      <p className="text-lg" style={{ color: 'var(--color-text-light)' }}>
                        200 Deyarmond St.<br />
                        Mio, MI 48647
                      </p>
                    </div>
                  </div>
  
                  {/* Social */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--sage-green)' }}>
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1" style={{ color: 'var(--charcoal)' }}>Facebook</h3>
                      <a 
                        href="https://www.facebook.com/profile.php?id=61573097220255" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-lg hover:underline"
                        style={{ color: 'var(--sage-green)' }}
                      >
                        Visit our page
                      </a>
                    </div>
                  </div>
                </div>
              </div>
  
              {/* Hours */}
              <div>
                <h2 className="text-3xl mb-8" style={{ color: 'var(--charcoal)' }}>
                  Office Hours
                </h2>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="space-y-4">
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Monday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Tuesday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>Closed</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Wednesday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Thursday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>Closed</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Friday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="font-semibold" style={{ color: 'var(--charcoal)' }}>Saturday & Sunday</span>
                      <span style={{ color: 'var(--color-text-light)' }}>Closed</span>
                    </div>
                  </div>
                  
                  <p className="text-sm italic mt-6 text-center" style={{ color: 'var(--color-text-light)' }}>
                    Appointments available by request
                  </p>
                </div>
  
                <div className="mt-8 p-6 rounded-lg text-center" style={{ backgroundColor: 'var(--warm-cream)' }}>
                  <p className="mb-4" style={{ color: 'var(--charcoal)' }}>
                    Ready to book your session?
                  </p>
                  <a 
                     href="tel:231-373-0536" 
                     className="inline-block px-6 py-3 rounded-full font-semibold transition-all duration-300"
                     style={{ 
                       backgroundColor: 'var(--sage-green)',
                       color: 'white',
                       boxShadow: '0 2px 8px rgba(139, 157, 131, 0.3)'
                     }}
                   >
                    Text Now: 231-373-0536
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Map Placeholder */}
        <section className="section-padding" style={{ backgroundColor: 'var(--warm-cream)' }}>
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl text-center mb-8" style={{ color: 'var(--charcoal)' }}>
              Find Us
            </h2>
            <div className="bg-white p-4 rounded-lg shadow-lg">
              <div 
                className="w-full h-96 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--warm-cream)' }}
              >
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--sage-green)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-lg mb-2" style={{ color: 'var(--charcoal)' }}>200 Deyarmond St., Mio, MI 48647</p>
                  <a 
                    href="https://maps.google.com/?q=200+Deyarmond+St+Mio+MI+48647" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-lg hover:underline"
                    style={{ color: 'var(--sage-green)' }}
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }