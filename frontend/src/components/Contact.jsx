import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

async function submitToWeb3Forms(payload) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    throw new Error('Missing Web3Forms access key (VITE_WEB3FORMS_ACCESS_KEY)');
  }
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ access_key: accessKey, ...payload }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Failed to send the form');
  }
  return data;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState(null);
  const [contactLoading, setContactLoading] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  async function handleSendMessage(e) {
    e.preventDefault();
    setContactLoading(true);
    setContactStatus(null);
    try {
      await submitToWeb3Forms({
        name: form.name,
        email: form.email,
        message: form.message,
        subject: `New Contact Form Message from ${form.name}`,
      });
      setContactStatus({ type: 'success', text: "Thanks! Your message has been sent. We'll get back to you soon." });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setContactStatus({ type: 'error', text: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setContactLoading(false);
    }
  }

  async function handleSubscribe(e) {
    e.preventDefault();
    setNewsletterLoading(true);
    setNewsletterStatus(null);
    try {
      await submitToWeb3Forms({
        email: newsletterEmail,
        subject: 'New Newsletter Subscription',
      });
      setNewsletterStatus({ type: 'success', text: 'Thanks for subscribing!' });
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus({ type: 'error', text: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setNewsletterLoading(false);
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
            {newsletterStatus ? (
              <p className={`text-sm ${newsletterStatus.type === 'success' ? 'text-primary' : 'text-red-400'}`}>
                {newsletterStatus.text}
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 p-3 rounded-lg bg-black/30 text-white border border-white/10 text-sm"
                  required
                />
                <button
                  type="submit"
                  disabled={newsletterLoading}
                  className="px-5 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium text-sm disabled:opacity-60"
                >
                  {newsletterLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
          </div>
        </div>

        <form onSubmit={handleSendMessage} className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 space-y-4">
          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
            required
          />
          <button
            type="submit"
            disabled={contactLoading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold disabled:opacity-60"
          >
            {contactLoading ? 'Sending...' : 'Send Message'}
          </button>
          {contactStatus && (
            <p className={`text-sm text-center ${contactStatus.type === 'success' ? 'text-primary' : 'text-red-400'}`}>
              {contactStatus.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
