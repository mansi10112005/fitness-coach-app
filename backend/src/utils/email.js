const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: Number(process.env.EMAIL_PORT) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

async function sendPasswordResetEmail(toEmail, resetToken) {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

  const info = await transporter.sendMail({
    from: '"FitCoach" <noreply@fitcoach.com>',
    to: toEmail,
    subject: 'Reset Your FitCoach Password',
    html: `
      <p>You requested a password reset.</p>
      <p><a href="${resetUrl}">Click here to reset your password</a></p>
      <p>This link expires in 1 hour. If you didn't request this, ignore this email.</p>
    `,
  });

  // Ethereal gives us a preview URL so we can view the "sent" email in a browser
  console.log('📧 Preview email at:', nodemailer.getTestMessageUrl(info));
}

async function sendContactMessage({ name, email, message }) {
  await transporter.sendMail({
    from: '"FitCoach Contact Form" <noreply@fitcoach.com>',
    to: 'mansikokate2005@gmail.com',
    replyTo: email,
    subject: `New Contact Form Message from ${name}`,
    html: `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });
}

module.exports = { sendPasswordResetEmail, sendContactMessage };

