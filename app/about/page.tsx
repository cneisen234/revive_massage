import Image from 'next/image';

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl mb-4" style={{ color: 'var(--sage-green)' }}>
            Meet Maggie Winans
          </h1>
          <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl mb-6" style={{ color: 'var(--charcoal)' }}>
                Your Partner in Wellness
              </h2>
              <div className="space-y-4 text-lg leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                <p>
                  Welcome to Revive Massage! I'm Maggie Winans, a licensed massage therapist dedicated to helping you achieve optimal wellness through personalized therapeutic care.
                </p>
                <p>
                  With 12 years of experience as a Physical Therapist Assistant, I developed a deep understanding of how the body moves, heals, and responds to treatment. This foundation inspired me to expand my expertise into massage therapy, where I can offer a more holistic approach to pain relief and relaxation.
                </p>
                <p>
                  At Revive Massage, I believe that every body is unique, and so should be every treatment. Whether you're seeking relief from chronic pain, recovering from an injury, or simply need to unwind and de-stress, I tailor each session to meet your specific needs and wellness goals.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <Image 
                src="/maggie1.jpg" 
                alt="Maggie Winans - Licensed Massage Therapist" 
                width={500} 
                height={600}
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image 
                src="/maggie2.jpg" 
                alt="Maggie Winans" 
                width={500} 
                height={600}
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl mb-6" style={{ color: 'var(--charcoal)' }}>
                My Approach
              </h2>
              <div className="space-y-4 text-lg leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                <p>
                  My sessions combine therapeutic techniques with a caring, attentive approach. I take the time to listen to your concerns, understand your body's needs, and create a treatment plan that works for you.
                </p>
                <p>
                  From Swedish relaxation massage to deeper therapeutic work, I offer a range of techniques designed to address your unique situation. My goal is not just to provide temporary relief, but to help you achieve lasting wellness and improved quality of life.
                </p>
                <p>
                  I'm passionate about helping people feel their best, and I look forward to being part of your wellness journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl text-center mb-12" style={{ color: 'var(--sage-green)' }}>
            Qualifications & Experience
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl mb-4" style={{ color: 'var(--dusty-rose)' }}>Education</h3>
              <ul className="space-y-3" style={{ color: 'var(--color-text-light)' }}>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--sage-green)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Licensed Massage Therapist</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--sage-green)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Physical Therapist Assistant (PTA)</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl mb-4" style={{ color: 'var(--dusty-rose)' }}>Experience</h3>
              <ul className="space-y-3" style={{ color: 'var(--color-text-light)' }}>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--sage-green)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>12+ years as Physical Therapist Assistant</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--sage-green)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Specialized in therapeutic and relaxation massage</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--sage-green)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Personalized treatment planning</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding text-center" style={{ backgroundColor: 'var(--sage-green)' }}>
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-4xl text-white mb-6">Let's Start Your Wellness Journey</h2>
          <p className="text-xl text-white mb-8 opacity-90">
            Book your personalized massage session today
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
            Schedule an Appointment
          </a>
        </div>
      </section>
    </main>
  );
}