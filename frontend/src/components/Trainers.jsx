import { motion } from 'framer-motion';
import { AtSign, Share2 } from 'lucide-react';

const trainers = [
  { name: 'Alex Rivera', specialty: 'Strength & Conditioning', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alex' },
  { name: 'Maya Chen', specialty: 'Nutrition & Weight Loss', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Maya' },
  { name: 'Jordan Blake', specialty: 'HIIT & Functional Fitness', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Jordan' },
  { name: 'Sam Torres', specialty: 'Yoga & Mobility', img: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sam' },
];

function Trainers() {
  return (
    <section id="trainers" className="py-24 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Meet Our Coaches</h2>
          <p className="text-text-muted text-lg">Certified professionals who've helped thousands transform.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="relative rounded-2xl overflow-hidden mb-4 aspect-square border border-white/10">
                <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-3">
                  <AtSign className="text-white" size={20} />
                  <Share2 className="text-white" size={20} />
                </div>
              </div>
              <h3 className="text-white font-semibold">{trainer.name}</h3>
              <p className="text-text-muted text-sm">{trainer.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trainers;