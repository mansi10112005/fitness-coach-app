process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION:', err);
});
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err);
});


const app = require('./app');
const db = require('./config/db');

const PORT = process.env.PORT || 5000;

db.getConnection()
  .then(() => {
    console.log('✅ MySQL connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MySQL connection failed:', err.message);
  });