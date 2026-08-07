const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const planRoutes = require('./routes/planRoutes');
const coachRoutes = require('./routes/coachRoutes');
const workoutRoutes = require('./routes/workoutRoutes');
const mealRoutes = require('./routes/mealRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const messageRoutes = require('./routes/messageRoutes');
const clientRoutes = require('./routes/clientRoutes');
const contactRoutes = require('./routes/contactRoutes');





const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Fitness Coach API is running' });
});


app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin', planRoutes);
app.use('/api/coach', coachRoutes);
app.use('/api/coach/workout-plans', workoutRoutes);
app.use('/api/coach/meal-plans', mealRoutes);
app.use('/api/coach/assignments', assignmentRoutes);
app.use('/api/coach/appointments', appointmentRoutes);
app.use('/api/coach/messages', messageRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/contact', contactRoutes);

module.exports = app;

