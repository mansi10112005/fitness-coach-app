import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await api.post('/auth/forgot-password', { email });
      setMessage(res.data.message);
    } catch {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-2">Forgot Password</h2>
        <p className="text-text-muted text-sm mb-6">Enter your email and we'll send you a reset link.</p>

        {message && <p className="text-secondary mb-4 text-sm">{message}</p>}
        {error && <p className="text-primary mb-4 text-sm">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
        />
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
        >
          Send Reset Link
        </button>

        <p className="text-text-muted text-sm mt-4 text-center">
          <Link to="/login" className="text-primary">Back to Login</Link>
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;