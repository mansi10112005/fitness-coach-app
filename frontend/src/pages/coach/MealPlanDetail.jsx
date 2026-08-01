import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getMealPlanDetail, addMeal, deleteMeal } from '../../services/mealService';

const timings = ['breakfast', 'lunch', 'dinner', 'snack'];
const emptyMeal = { name: '', calories: '', protein_g: '', carbs_g: '', fat_g: '', ingredients: '', recipe: '', meal_timing: 'breakfast' };

function MealPlanDetail() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyMeal);

  useEffect(() => {
    loadPlan();
  }, [id]);

  function loadPlan() {
    getMealPlanDetail(id)
      .then((res) => setPlan(res.data))
      .catch(() => setError('Plan not found'));
  }

  async function handleAddMeal(e) {
    e.preventDefault();
    try {
      await addMeal(id, form);
      setForm(emptyMeal);
      setShowForm(false);
      loadPlan();
    } catch {
      setError('Failed to add meal');
    }
  }

  async function handleDeleteMeal(mealId) {
    if (!window.confirm('Remove this meal?')) return;
    try {
      await deleteMeal(mealId);
      setPlan((prev) => ({ ...prev, meals: prev.meals.filter((m) => m.id !== mealId) }));
    } catch {
      setError('Failed to remove meal');
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <Link to="/coach/meal-plans" className="flex items-center gap-2 text-text-muted hover:text-white mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Plans
      </Link>

      {error && <p className="text-primary mb-4">{error}</p>}

      {plan && (
        <>
          <h1 className="text-3xl font-bold text-white mb-1">{plan.title}</h1>
          <p className="text-text-muted mb-8 capitalize">{plan.category?.replace('_', ' ')}</p>

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Meals</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium"
            >
              <Plus size={16} /> Add Meal
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleAddMeal} className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <input placeholder="Meal Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10 md:col-span-2" required />
                <select value={form.meal_timing} onChange={(e) => setForm({ ...form, meal_timing: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10 capitalize">
                  {timings.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <input type="number" placeholder="Calories" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" step="0.1" placeholder="Protein (g)" value={form.protein_g} onChange={(e) => setForm({ ...form, protein_g: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" step="0.1" placeholder="Carbs (g)" value={form.carbs_g} onChange={(e) => setForm({ ...form, carbs_g: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" step="0.1" placeholder="Fat (g)" value={form.fat_g} onChange={(e) => setForm({ ...form, fat_g: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10 md:col-span-3" />
              </div>
              <textarea placeholder="Ingredients (comma separated)" value={form.ingredients} onChange={(e) => setForm({ ...form, ingredients: e.target.value })} className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4" rows={2} />
              <textarea placeholder="Recipe" value={form.recipe} onChange={(e) => setForm({ ...form, recipe: e.target.value })} className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4" rows={3} />
              <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
                Add Meal
              </button>
            </form>
          )}

          <div className="space-y-3">
            {plan.meals.map((meal) => (
              <div key={meal.id} className="bg-surface/60 border border-white/10 rounded-xl p-5 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-medium">{meal.name}</h3>
                    <span className="px-2 py-0.5 rounded-md bg-white/5 text-text-muted text-xs capitalize">{meal.meal_timing}</span>
                  </div>
                  <div className="text-text-muted text-xs flex gap-3 flex-wrap">
                    {meal.calories && <span>{meal.calories} cal</span>}
                    {meal.protein_g && <span>{meal.protein_g}g protein</span>}
                    {meal.carbs_g && <span>{meal.carbs_g}g carbs</span>}
                    {meal.fat_g && <span>{meal.fat_g}g fat</span>}
                  </div>
                </div>
                <button onClick={() => handleDeleteMeal(meal.id)}>
                  <Trash2 className="text-primary hover:opacity-70" size={16} />
                </button>
              </div>
            ))}
            {plan.meals.length === 0 && !showForm && (
              <p className="text-text-muted text-center py-8">No meals added yet.</p>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default MealPlanDetail;