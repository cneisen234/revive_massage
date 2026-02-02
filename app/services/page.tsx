import Image from 'next/image';
import Link from 'next/link';

export default function Services() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl mb-4" style={{ color: 'var(--sage-green)' }}>
            Services & Pricing
          </h1>
          <div className="w-24 h-1 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
          <p className="text-xl" style={{ color: 'var(--color-text-light)' }}>
            Personalized massage therapy tailored to your unique needs
          </p>
        </div>
      </section>

      {/* Massage Room Image */}
      <section className="py-12" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-4xl px-4">
          <Image 
            src="/massage-room.jpg" 
            alt="Peaceful massage room at Revive Massage" 
            width={1200} 
            height={800}
            className="rounded-lg shadow-xl w-full h-auto"
          />
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl text-center mb-12" style={{ color: 'var(--charcoal)' }}>
            Massage Techniques
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--sage-green)' }}>
              <h3 className="text-2xl mb-4" style={{ color: 'var(--sage-green)' }}>Swedish Massage</h3>
              <p className="leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                A gentle, relaxing massage using long, flowing strokes to promote circulation, ease muscle tension, and induce deep relaxation. Perfect for stress relief and overall wellness.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md border-t-4" style={{ borderColor: 'var(--dusty-rose)' }}>
              <h3 className="text-2xl mb-4" style={{ color: 'var(--dusty-rose)' }}>Therapeutic Massage</h3>
              <p className="leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                Targeted treatment focusing on specific problem areas. Uses deeper pressure and specialized techniques to address chronic pain, injury recovery, and muscle dysfunction.
              </p>
            </div>
          </div>

          <div className="mt-8 p-8 rounded-lg" style={{ backgroundColor: 'var(--warm-cream)' }}>
            <p className="text-center text-lg italic" style={{ color: 'var(--charcoal)' }}>
              "Each session is tailored to your specific needs and personal wellness goals. I combine various techniques to create the most effective treatment for you."
            </p>
            <p className="text-center mt-4 font-semibold" style={{ color: 'var(--sage-green)' }}>
              - Maggie Winans, LMT
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl text-center mb-4" style={{ color: 'var(--charcoal)' }}>
            Rates & Hours
          </h2>
          <div className="w-24 h-1 mx-auto rounded-full mb-12" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Pricing */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-6 text-center" style={{ color: 'var(--sage-green)' }}>
                Swedish or Therapeutic Massage
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-lg" style={{ color: 'var(--charcoal)' }}>30 minutes</span>
                  <span className="text-2xl font-semibold" style={{ color: 'var(--sage-green)' }}>$35</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-lg" style={{ color: 'var(--charcoal)' }}>60 minutes</span>
                  <span className="text-2xl font-semibold" style={{ color: 'var(--sage-green)' }}>$65</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-lg" style={{ color: 'var(--charcoal)' }}>90 minutes</span>
                  <span className="text-2xl font-semibold" style={{ color: 'var(--sage-green)' }}>$90</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg" style={{ color: 'var(--charcoal)' }}>120 minutes</span>
                  <span className="text-2xl font-semibold" style={{ color: 'var(--sage-green)' }}>$130</span>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl mb-6 text-center" style={{ color: 'var(--dusty-rose)' }}>
                Office Hours
              </h3>
              <div className="space-y-4" style={{ color: 'var(--charcoal)' }}>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Monday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</p>
                </div>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Tuesday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>Closed</p>
                </div>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Wednesday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</p>
                </div>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Thursday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>Closed</p>
                </div>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Friday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>9:30 AM - 4:30 PM</p>
                </div>
                <div className="pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
                  <p className="font-semibold mb-1">Saturday & Sunday</p>
                  <p style={{ color: 'var(--color-text-light)' }}>Closed</p>
                </div>
                <p className="text-sm italic pt-2" style={{ color: 'var(--color-text-light)' }}>
                  Appointments available by request
                </p>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl mb-4" style={{ color: 'var(--sage-green)' }}>
              Ready to Book?
            </h3>
            <p className="text-lg mb-4" style={{ color: 'var(--color-text-light)' }}>
              Call or text to schedule your appointment
            </p>
            <p className="text-3xl font-semibold mb-6" style={{ color: 'var(--charcoal)' }}>
              <a href="tel:231-373-0536" className="hover:underline">231-373-0536</a>
            </p>
            <Link 
                href="/contact" 
                className="inline-block px-6 py-3 rounded-full font-semibold transition-all duration-300"
                style={{ 
                    backgroundColor: 'var(--sage-green)',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(139, 157, 131, 0.3)'
                }}
                >
                Contact Maggie
            </Link>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl text-center mb-12" style={{ color: 'var(--charcoal)' }}>
            What to Expect
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--sage-green)' }}>
                <span className="text-2xl text-white font-bold">1</span>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Consultation</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                We'll discuss your needs, concerns, and wellness goals before your session
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--dusty-rose)' }}>
                <span className="text-2xl text-white font-bold">2</span>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Personalized Treatment</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                Enjoy a customized massage session tailored specifically to your body's needs
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--golden-yellow)' }}>
                <span className="text-2xl text-white font-bold">3</span>
              </div>
              <h3 className="text-xl mb-2" style={{ color: 'var(--charcoal)' }}>Aftercare Advice</h3>
              <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                Receive guidance on maintaining your wellness between sessions
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}