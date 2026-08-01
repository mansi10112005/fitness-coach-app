import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  { name: 'Priya S.', quote: 'Lost 12kg in 4 months with a plan that actually fit my lifestyle. My coach checked in every single week.', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Priya' },
  { name: 'Marcus T.', quote: 'The progress tracking kept me accountable in a way no gym app ever has. Genuinely changed my habits.', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus' },
  { name: 'Elena R.', quote: 'Having a real coach to message made all the difference over generic workout apps I tried before.', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Elena' },
];

function Testimonials() {
  return (
    <section className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Real Results, Real Stories</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <Quote className="text-primary mb-4" size={28} />
              <p className="text-text-muted text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <span className="text-white font-medium text-sm">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;