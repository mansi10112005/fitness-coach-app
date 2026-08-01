import { motion } from 'framer-motion';
import { Dumbbell, Apple, LineChart, MessageCircle, Calendar, Trophy } from 'lucide-react';

const features = [
  { icon: Dumbbell, title: 'Custom Workout Plans', desc: 'Exercises tailored to your goals, equipment, and fitness level.' },
  { icon: Apple, title: 'Nutrition Guidance', desc: 'Meal plans built around your calorie and macro targets.' },
  { icon: LineChart, title: 'Progress Tracking', desc: 'Visualize your weight, BMI, and measurements over time.' },
  { icon: MessageCircle, title: 'Direct Coach Chat', desc: 'Message your coach anytime with questions or check-ins.' },
  { icon: Calendar, title: 'Easy Scheduling', desc: 'Book and manage appointments with your coach in seconds.' },
  { icon: Trophy, title: 'Achievements & Streaks', desc: 'Stay motivated with badges and daily fitness streaks.' },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Succeed</h2>
          <p className="text-text-muted text-lg">One platform, every tool for your fitness journey.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors"
            >
              <feature.icon className="text-primary mb-4" size={32} />
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-text-muted text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;