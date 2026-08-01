import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getWorkoutPlanDetail, addExercise, deleteExercise } from '../../services/workoutService';

const difficulties = ['beginner', 'intermediate', 'advanced'];
const emptyExercise = { name: '', sets: '', reps: '', rest_seconds: '', calories_burned: '', equipment: '', difficulty: 'beginner', instructions: '' };

function WorkoutPlanDetail() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyExercise);

  useEffect(() => {
    loadPlan();
  }, [id]);

  function loadPlan() {
    getWorkoutPlanDetail(id)
      .then((res) => setPlan(res.data))
      .catch(() => setError('Plan not found'));
  }

  async function handleAddExercise(e) {
    e.preventDefault();
    try {
      await addExercise(id, form);
      setForm(emptyExercise);
      setShowForm(false);
      loadPlan();
    } catch {
      setError('Failed to add exercise');
    }
  }

  async function handleDeleteExercise(exerciseId) {
    if (!window.confirm('Remove this exercise?')) return;
    try {
      await deleteExercise(exerciseId);
      setPlan((prev) => ({ ...prev, exercises: prev.exercises.filter((ex) => ex.id !== exerciseId) }));
    } catch {
      setError('Failed to remove exercise');
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <Link to="/coach/workout-plans" className="flex items-center gap-2 text-text-muted hover:text-white mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Plans
      </Link>

      {error && <p className="text-primary mb-4">{error}</p>}

      {plan && (
        <>
          <h1 className="text-3xl font-bold text-white mb-1">{plan.title}</h1>
          <p className="text-text-muted mb-8 capitalize">{plan.category} · {plan.description}</p>

          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold text-lg">Exercises</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium"
            >
              <Plus size={16} /> Add Exercise
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleAddExercise} className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-6">
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <input placeholder="Exercise Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10 md:col-span-3" required />
                <input type="number" placeholder="Sets" value={form.sets} onChange={(e) => setForm({ ...form, sets: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" placeholder="Reps" value={form.reps} onChange={(e) => setForm({ ...form, reps: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" placeholder="Rest (sec)" value={form.rest_seconds} onChange={(e) => setForm({ ...form, rest_seconds: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input type="number" placeholder="Calories Burned" value={form.calories_burned} onChange={(e) => setForm({ ...form, calories_burned: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <input placeholder="Equipment" value={form.equipment} onChange={(e) => setForm({ ...form, equipment: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10" />
                <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="p-3 rounded-lg bg-black/30 text-white border border-white/10 capitalize">
                  {difficulties.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <textarea placeholder="Instructions" value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4" rows={2} />
              <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
                Add Exercise
              </button>
            </form>
          )}

          <div className="space-y-3">
            {plan.exercises.map((ex) => (
              <div key={ex.id} className="bg-surface/60 border border-white/10 rounded-xl p-5 flex items-start justify-between">
                <div>
                  <h3 className="text-white font-medium mb-1">{ex.name}</h3>
                  <div className="text-text-muted text-xs flex gap-3 flex-wrap">
                    {ex.sets && <span>{ex.sets} sets</span>}
                    {ex.reps && <span>{ex.reps} reps</span>}
                    {ex.rest_seconds && <span>{ex.rest_seconds}s rest</span>}
                    {ex.calories_burned && <span>{ex.calories_burned} cal</span>}
                    {ex.equipment && <span>{ex.equipment}</span>}
                    <span className="capitalize">{ex.difficulty}</span>
                  </div>
                </div>
                <button onClick={() => handleDeleteExercise(ex.id)}>
                  <Trash2 className="text-primary hover:opacity-70" size={16} />
                </button>
              </div>
            ))}
            {plan.exercises.length === 0 && !showForm && (
              <p className="text-text-muted text-center py-8">No exercises added yet.</p>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default WorkoutPlanDetail;