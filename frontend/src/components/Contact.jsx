import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import api from '../services/api';

function Contact() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('');

  function handleSubscribe(e) {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  }

  async function handleContactSubmit(e) {
    e.preventDefault();
    setContactStatus('');
    try {
      await api.post('/contact', contactForm);
      setContactStatus('success');
      setContactForm({ name: '', email: '', message: '' });
    } catch {
      setContactStatus('error');
    }
  }

  return (
    <section id="contact" className="py-24 px-6 bg-bg">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold text-white mb-6">Get In Touch</h2>
          <p className="text-text-muted mb-8">Questions before you sign up? We're happy to help.</p>

          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-3 text-text-muted">
              <Mail className="text-primary" size={20} /> hello@fitcoach.com
            </div>
            <div className="flex items-center gap-3 text-text-muted">
              <Phone className="text-primary" size={20} /> +1 (555) 123-4567
            </div>
            <div className="flex items-center gap-3 text-text-muted">
              <MapPin className="text-primary" size={20} /> Los Angeles, CA
            </div>
          </div>

          <div className="bg-surface/60 border border-white/10 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-3">Join our Newsletter</h3>
            {subscribed ? (
              <p className="text-primary text-sm">Thanks for subscribing! 🎉</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 p-3 rounded-lg bg-black/30 text-white border border-white/10 text-sm"
                  required
                />
                <button className="px-5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium text-sm">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <form
          onSubmit={handleContactSubmit}
          className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 space-y-4"
        >
          {contactStatus === 'success' && (
            <p className="text-secondary text-sm">Thank you for sending message, will get in touch soon.</p>
          )}
          {contactStatus === 'error' && (
            <p className="text-primary text-sm">Something went wrong. Please try again.</p>
          )}
          <input
            placeholder="Your Name"
            value={contactForm.name}
            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={contactForm.email}
            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            value={contactForm.message}
            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;