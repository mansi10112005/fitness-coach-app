import { motion } from 'framer-motion';
import { Target, Users, Award } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Active Members', value: '2,500+' },
  { icon: Award, label: 'Certified Coaches', value: '40+' },
  { icon: Target, label: 'Goals Achieved', value: '10,000+' },
];

function About() {
  return (
    <section id="about" className="py-24 px-6 bg-bg">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Built by Coaches, <span className="text-primary">for Results</span>
          </h2>
          <p className="text-text-muted text-lg leading-relaxed mb-8">
            FitCoach connects you with certified trainers who build workout and nutrition plans
            tailored to your body, your goals, and your schedule — not a generic template.
            Every plan is designed by a real human who tracks your progress every step of the way.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="text-primary mx-auto mb-2" size={28} />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-text-muted text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-96 rounded-2xl overflow-hidden bg-surface border border-white/10"
        >
          <img
            src="/about-training.jpg"
            alt="Coach training a client"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default About;