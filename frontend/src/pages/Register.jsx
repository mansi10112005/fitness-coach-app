import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../services/authService';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'client' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await registerUser(form);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Create Account</h2>

        {error && <p className="text-primary mb-4 text-sm">{error}</p>}
        {success && <p className="text-secondary mb-4 text-sm">{success}</p>}

        <input
          type="text" name="name" placeholder="Full Name"
          value={form.name} onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
        />
        <input
          type="email" name="email" placeholder="Email"
          value={form.email} onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
        />
        <input
          type="password" name="password" placeholder="Password"
          value={form.password} onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
          minLength={8}
        />

        <select
          name="role" value={form.role} onChange={handleChange}
          className="w-full mb-6 p-3 rounded-lg bg-black/30 text-white border border-white/10"
        >
          <option value="client">I'm a Client</option>
          <option value="coach">I'm a Coach</option>
        </select>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
        >
          Register
        </button>

        <p className="text-text-muted text-sm mt-4 text-center">
          Already have an account? <Link to="/login" className="text-primary">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;