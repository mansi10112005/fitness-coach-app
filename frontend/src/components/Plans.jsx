import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$29',
    period: '/mo',
    features: ['1 Workout Plan', 'Basic Progress Tracking', 'Email Support'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$59',
    period: '/mo',
    features: ['Custom Workout + Meal Plans', 'Dedicated Coach', 'Chat with Coach', 'Progress Reports'],
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '$99',
    period: '/mo',
    features: ['Everything in Pro', 'Weekly Check-in Calls', 'Priority Support', 'Custom Challenges'],
    highlighted: false,
  },
];

function Plans() {
  return (
    <section id="plans" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Membership Plans</h2>
          <p className="text-text-muted text-lg">Simple pricing. Cancel anytime.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl p-8 border ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-primary/10 to-surface border-primary scale-105'
                  : 'bg-surface/60 border-white/10'
              }`}
            >
              {plan.highlighted && (
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold mb-4">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-white font-bold text-2xl mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-text-muted">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-text-muted text-sm">
                    <Check className="text-primary flex-shrink-0" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Choose {plan.name}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Plans;