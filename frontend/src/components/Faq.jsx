import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'Do I need gym equipment?', a: "No — your coach builds your plan around whatever equipment you have, even if it's just bodyweight." },
  { q: 'Can I switch coaches later?', a: 'Yes, you can request a coach change anytime from your dashboard settings.' },
  { q: 'Is there a free trial?', a: 'We offer a 7-day trial on the Pro plan, no credit card required.' },
  { q: 'How often do I hear from my coach?', a: 'Weekly check-ins are standard, but you can message your coach anytime through the app.' },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 px-6 bg-surface/30">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="bg-surface/60 border border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-medium">{faq.q}</span>
                <ChevronDown
                  className={`text-primary transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                  size={20}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-text-muted text-sm">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;