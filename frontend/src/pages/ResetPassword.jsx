import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      await api.post(`/auth/reset-password/${token}`, { newPassword: password });
      setSuccess('Password reset! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to reset password');
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Reset Password</h2>

        {error && <p className="text-primary mb-4 text-sm">{error}</p>}
        {success && <p className="text-secondary mb-4 text-sm">{success}</p>}

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
          minLength={8}
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg bg-black/30 text-white border border-white/10"
          required
          minLength={8}
        />
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold"
        >
          Reset Password
        </button>

        <p className="text-text-muted text-sm mt-4 text-center">
          <Link to="/login" className="text-primary">Back to Login</Link>
        </p>
      </form>
    </div>
  );
}

export default ResetPassword;