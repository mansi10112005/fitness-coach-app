import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Droplet, Flame } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyProgress, logProgress } from '../../services/clientService';

const emptyForm = {
  weight_kg: '', body_fat_percent: '', muscle_mass_kg: '',
  waist_cm: '', chest_cm: '', arms_cm: '', legs_cm: '',
  water_intake_ml: '', calories_consumed: '',
};

function ProgressTracker() {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadProgress();
  }, []);

  function loadProgress() {
    getMyProgress().then((res) => setEntries(res.data)).catch(() => setError('Failed to load progress'));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await logProgress(form);
      setSuccess("Today's progress saved!");
      setForm(emptyForm);
      loadProgress();
    } catch {
      setError('Failed to save progress');
    }
  }

  const chartData = entries.map((e) => ({
    date: new Date(e.logged_date).toLocaleDateString([], { month: 'short', day: 'numeric' }),
    weight: e.weight_kg,
    bmi: e.bmi,
  }));

  const latest = entries[entries.length - 1];

  return (
    <DashboardLayout navItems={clientNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Progress Tracker</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {success && <p className="text-secondary mb-4">{success}</p>}

      {latest && (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
            <TrendingUp className="text-primary mb-2" size={20} />
            <div className="text-2xl font-bold text-white">{latest.weight_kg || '—'} kg</div>
            <div className="text-text-muted text-xs">Latest Weight (BMI: {latest.bmi || '—'})</div>
          </div>
          <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
            <Droplet className="text-primary mb-2" size={20} />
            <div className="text-2xl font-bold text-white">{latest.water_intake_ml || '—'} ml</div>
            <div className="text-text-muted text-xs">Water Intake</div>
          </div>
          <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
            <Flame className="text-primary mb-2" size={20} />
            <div className="text-2xl font-bold text-white">{latest.calories_consumed || '—'}</div>
            <div className="text-text-muted text-xs">Calories Consumed</div>
          </div>
        </div>
      )}

      {chartData.length > 1 && (
        <div className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-8">
          <h2 className="text-white font-semibold mb-6">Weight Over Time</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff1a" />
              <XAxis dataKey="date" stroke="#A0A0A0" />
              <YAxis stroke="#A0A0A0" />
              <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #ffffff1a' }} />
              <Line type="monotone" dataKey="weight" stroke="#FF3B30" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4">Log Today's Progress</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input type="number" step="0.1" placeholder="Weight (kg)" value={form.weight_kg} onChange={(e) => setForm({ ...form, weight_kg: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Body Fat %" value={form.body_fat_percent} onChange={(e) => setForm({ ...form, body_fat_percent: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Muscle Mass (kg)" value={form.muscle_mass_kg} onChange={(e) => setForm({ ...form, muscle_mass_kg: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Waist (cm)" value={form.waist_cm} onChange={(e) => setForm({ ...form, waist_cm: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Chest (cm)" value={form.chest_cm} onChange={(e) => setForm({ ...form, chest_cm: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Arms (cm)" value={form.arms_cm} onChange={(e) => setForm({ ...form, arms_cm: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" step="0.1" placeholder="Legs (cm)" value={form.legs_cm} onChange={(e) => setForm({ ...form, legs_cm: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" placeholder="Water Intake (ml)" value={form.water_intake_ml} onChange={(e) => setForm({ ...form, water_intake_ml: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
            <input type="number" placeholder="Calories Consumed" value={form.calories_consumed} onChange={(e) => setForm({ ...form, calories_consumed: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
          </div>
          <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
            Save Progress
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default ProgressTracker;