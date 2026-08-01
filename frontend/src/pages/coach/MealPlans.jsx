import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, ChevronRight } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getMyMealPlans, createMealPlan, deleteMealPlan } from '../../services/mealService';

const categories = ['weight_loss', 'weight_gain', 'muscle_building', 'maintenance', 'vegetarian', 'vegan', 'keto', 'high_protein'];

function MealPlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'weight_loss' });

  useEffect(() => {
    loadPlans();
  }, []);

  function loadPlans() {
    setLoading(true);
    getMyMealPlans()
      .then((res) => setPlans(res.data))
      .catch(() => setError('Failed to load plans'))
      .finally(() => setLoading(false));
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await createMealPlan(form);
      setForm({ title: '', category: 'weight_loss' });
      setShowForm(false);
      loadPlans();
    } catch {
      setError('Failed to create plan');
    }
  }

  async function handleDelete(id, e) {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Delete this meal plan?')) return;
    try {
      await deleteMealPlan(id);
      setPlans((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError('Failed to delete plan');
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Meal Plans</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
        >
          <Plus size={18} /> New Plan
        </button>
      </div>

      {error && <p className="text-primary mb-4">{error}</p>}

      {showForm && (
        <form onSubmit={handleCreate} className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              placeholder="Plan Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10 capitalize"
            >
              {categories.map((c) => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
            </select>
          </div>
          <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
            Create Plan
          </button>
        </form>
      )}

      {loading && <p className="text-text-muted">Loading...</p>}

      {!loading && (
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Link
              key={plan.id}
              to={`/coach/meal-plans/${plan.id}`}
              className="bg-surface/60 border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-white font-semibold">{plan.title}</h3>
                <button onClick={(e) => handleDelete(plan.id, e)}>
                  <Trash2 className="text-primary hover:opacity-70" size={16} />
                </button>
              </div>
              <span className="inline-block px-2 py-1 rounded-md bg-white/5 text-text-muted text-xs capitalize mb-3">
                {plan.category?.replace('_', ' ')}
              </span>
              <div className="flex items-center text-primary text-sm">
                View meals <ChevronRight size={16} />
              </div>
            </Link>
          ))}
          {plans.length === 0 && !showForm && (
            <p className="text-text-muted col-span-3 text-center py-8">No meal plans yet. Create your first one.</p>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

export default MealPlans;