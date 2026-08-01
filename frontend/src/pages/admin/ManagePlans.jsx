import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { adminNavItems } from '../../config/adminNav';
import { getAllPlans, createPlan, updatePlan, deletePlan } from '../../services/planService';

const emptyForm = { name: '', price: '', duration_days: '', features: '' };

function ManagePlans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadPlans();
  }, []);

  function loadPlans() {
    setLoading(true);
    getAllPlans()
      .then((res) => setPlans(res.data))
      .catch(() => setError('Failed to load plans'))
      .finally(() => setLoading(false));
  }

  function openCreateForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function openEditForm(plan) {
    setForm({
      name: plan.name,
      price: plan.price,
      duration_days: plan.duration_days,
      features: plan.features || '',
    });
    setEditingId(plan.id);
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updatePlan(editingId, form);
      } else {
        await createPlan(form);
      }
      setShowForm(false);
      loadPlans();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save plan');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this plan?')) return;
    try {
      await deletePlan(id);
      setPlans((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete plan');
    }
  }

  return (
    <DashboardLayout navItems={adminNavItems}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Manage Plans</h1>
        <button
          onClick={openCreateForm}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
        >
          <Plus size={18} /> New Plan
        </button>
      </div>

      {error && <p className="text-primary mb-4">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-8 relative"
        >
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="absolute top-4 right-4 text-text-muted hover:text-white"
          >
            <X size={20} />
          </button>
          <h2 className="text-white font-semibold mb-4">{editingId ? 'Edit Plan' : 'New Plan'}</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              placeholder="Plan Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
            <input
              type="number"
              step="0.01"
              placeholder="Price ($)"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
            <input
              type="number"
              placeholder="Duration (days)"
              value={form.duration_days}
              onChange={(e) => setForm({ ...form, duration_days: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
          </div>
          <textarea
            placeholder="Features (comma separated)"
            value={form.features}
            onChange={(e) => setForm({ ...form, features: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4"
            rows={2}
          />
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
          >
            {editingId ? 'Update Plan' : 'Create Plan'}
          </button>
        </form>
      )}

      {!loading && (
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-surface/60 border border-white/10 rounded-2xl p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                <div className="flex gap-2">
                  <button onClick={() => openEditForm(plan)}>
                    <Pencil className="text-text-muted hover:text-white" size={16} />
                  </button>
                  <button onClick={() => handleDelete(plan.id)}>
                    <Trash2 className="text-primary hover:opacity-70" size={16} />
                  </button>
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">${plan.price}</div>
              <div className="text-text-muted text-sm mb-3">{plan.duration_days} days</div>
              <p className="text-text-muted text-xs">{plan.features}</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

export default ManagePlans;