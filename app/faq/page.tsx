'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "This is my first massage, what can I expect?",
    answer: "If this is your first massage, don't worry! I'll explain everything before we begin and make sure you're comfortable throughout the session. Feel free to ask any questions you have - there are no silly questions when it comes to your comfort and care."
  },
  {
    question: "What should I wear to my appointment?",
    answer: "Wear comfortable, loose-fitting clothing. You'll undress to your comfort level for the massage. You'll be properly draped with sheets throughout the entire session, with only the area being worked on exposed."
  },
  {
    question: "How should I prepare for my massage?",
    answer: "Avoid eating a heavy meal right before your appointment. Arrive a few minutes early to relax and fill out any necessary paperwork. Let me know about any injuries, areas of pain, or health conditions. Communicate your pressure preferences during the massage - speak up if anything is uncomfortable."
  },
  {
    question: "Will the massage hurt?",
    answer: "Therapeutic massage may involve some discomfort when working on problem areas, but it should never be painful. I'll always check in with you about pressure and adjust to your comfort level. Some soreness the next day is normal, similar to after exercise, but sharp pain is not. Always communicate with me during the session."
  },
  {
    question: "How long will results last?",
    answer: "Results vary depending on your condition and lifestyle. Some people feel immediate relief, while others need several sessions for lasting benefits. Regular massage (weekly, bi-weekly, or monthly) typically provides the best long-term results. I'll work with you to create a treatment plan that fits your needs and goals."
  },
  {
    question: "What's the difference between Swedish and therapeutic massage?",
    answer: "Swedish massage uses lighter pressure with flowing strokes focused on relaxation and stress relief. Therapeutic massage uses deeper, more targeted techniques to address specific pain, injuries, or chronic conditions. Both can be beneficial - we'll choose the approach that best meets your needs."
  },
  {
    question: "What should I do after my massage?",
    answer: "Drink plenty of water to help flush out toxins released during the massage. Take it easy for the rest of the day if possible. Some soreness is normal and should subside within a day or two. Apply ice to any areas that feel inflamed. Listen to your body and rest if needed."
  },
  {
    question: "Can I talk during my massage?",
    answer: "Absolutely! Some people prefer quiet relaxation, while others like to chat. There's no right or wrong - whatever makes you comfortable. Do speak up about pressure, temperature, or any discomfort. Your massage is your time, so feel free to experience it however you'd like."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 px-4" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl mb-4" style={{ color: 'var(--sage-green)' }}>
            Frequently Asked Questions
          </h1>
          <div className="w-24 h-1 mx-auto rounded-full mb-6" style={{ backgroundColor: 'var(--dusty-rose)' }}></div>
          <p className="text-xl" style={{ color: 'var(--color-text-light)' }}>
            Everything you need to know about massage therapy at Revive
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="section-padding" style={{ backgroundColor: 'var(--soft-white)' }}>
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-opacity-50 transition-colors cursor-pointer"
                  style={{ backgroundColor: openIndex === index ? 'var(--warm-cream)' : 'white' }}
                >
                  <span className="font-semibold text-lg pr-8" style={{ color: 'var(--charcoal)' }}>
                    {faq.question}
                  </span>
                  <svg 
                    className="w-6 h-6 flex-shrink-0 transition-transform duration-300"
                    style={{ 
                      color: 'var(--sage-green)',
                      transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0)'
                    }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  className="overflow-hidden transition-all duration-300"
                  style={{ 
                    maxHeight: openIndex === index ? '500px' : '0'
                  }}
                >
                  <div className="px-6 pb-5 pt-5" style={{ color: 'var(--color-text-light)' }}>
                    <p className="leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl mb-6" style={{ color: 'var(--charcoal)' }}>
            Still Have Questions?
          </h2>
          <p className="text-xl mb-8" style={{ color: 'var(--color-text-light)' }}>
            I'm here to help! Feel free to reach out with any questions or concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:231-373-0536" 
                className="inline-block px-6 py-3 rounded-full font-semibold transition-all duration-300"
                style={{ 
                    backgroundColor: 'var(--sage-green)',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(139, 157, 131, 0.3)'
                }}
            >
              Text: 231-373-0536
            </a>
            <a href="/contact" 
                className="inline-block px-6 py-3 rounded-full font-semibold transition-all duration-300"
                style={{ 
                    backgroundColor: 'var(--dusty-rose)',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(184, 145, 144, 0.3)'
                }}
                >
              Contact Page
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}