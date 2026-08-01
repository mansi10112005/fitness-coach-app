import { motion } from 'framer-motion';

const services = [
  { title: 'Personal Training', desc: 'One-on-one coaching designed entirely around you.', img: '/service-personal.jpg' },
  { title: 'Nutrition Coaching', desc: 'Meal plans and macro guidance from certified nutrition coaches.', img: '/service-nutrition.jpg' },
  { title: 'Group Programs', desc: 'Join structured group challenges and stay accountable together.', img: '/service-group.jpg' },
];

function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-text-muted text-lg">Choose the coaching style that fits how you work best.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white font-bold text-xl mb-2">{service.title}</h3>
                <p className="text-text-muted text-sm">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;