import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await loginUser(form);
      login(res.data.user, res.data.token);

      const role = res.data.user.role;
      if (role === 'admin') navigate('/admin/dashboard');
      else if (role === 'coach') navigate('/coach/dashboard');
      else navigate('/client/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Login</h2>

        {error && <p className="text-primary mb-4 text-sm">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
        />

<div className="text-right mb-6">
  <Link to="/forgot-password" className="text-text-muted text-sm hover:text-primary">
    Forgot password?
  </Link>
</div>

        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;