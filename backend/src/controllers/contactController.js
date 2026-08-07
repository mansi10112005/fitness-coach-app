const { sendContactMessage } = require('../utils/email');

async function submitContactForm(req, res) {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    await sendContactMessage({ name, email, message });

    res.json({ message: 'Message sent successfully' });
  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
}

module.exports = { submitContactForm };