require('dotenv').config({ path: 'C:/Users/mansi/fitness-coach-app/backend/.env' });
const nodemailer = require('nodemailer');

const host = process.argv[2] || process.env.EMAIL_HOST;
const port = Number(process.argv[3] || process.env.EMAIL_PORT);

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  tls: { rejectUnauthorized: false },
});

transporter.verify()
  .then(() => { console.log('SMTP VERIFY OK on', host + ':' + port); process.exit(0); })
  .catch((err) => { console.error('SMTP VERIFY FAILED on', host + ':' + port, '-', err.message); process.exit(1); });
