import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Dumbbell, Apple, X, Plus } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getClientDetail } from '../../services/coachService';
import { getMyWorkoutPlans } from '../../services/workoutService';
import { getMyMealPlans } from '../../services/mealService';
import {
  getClientAssignments, assignWorkoutPlan, assignMealPlan,
  unassignWorkoutPlan, unassignMealPlan,
} from '../../services/assignmentService';

function ClientDetail() {
  const { clientId } = useParams();
  const [client, setClient] = useState(null);
  const [assignments, setAssignments] = useState({ workoutPlans: [], mealPlans: [] });
  const [myWorkoutPlans, setMyWorkoutPlans] = useState([]);
  const [myMealPlans, setMyMealPlans] = useState([]);
  const [error, setError] = useState('');
  const [selectedWorkout, setSelectedWorkout] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('');

  useEffect(() => {
    loadAll();
  }, [clientId]);

  function loadAll() {
    Promise.all([
      getClientDetail(clientId),
      getClientAssignments(clientId),
      getMyWorkoutPlans(),
      getMyMealPlans(),
    ])
      .then(([clientRes, assignRes, workoutRes, mealRes]) => {
        setClient(clientRes.data);
        setAssignments(assignRes.data);
        setMyWorkoutPlans(workoutRes.data);
        setMyMealPlans(mealRes.data);
      })
      .catch(() => setError('Failed to load client data'));
  }

  async function handleAssignWorkout(e) {
    e.preventDefault();
    if (!selectedWorkout) return;
    try {
      await assignWorkoutPlan(clientId, selectedWorkout);
      setSelectedWorkout('');
      loadAll();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to assign workout plan');
    }
  }

  async function handleAssignMeal(e) {
    e.preventDefault();
    if (!selectedMeal) return;
    try {
      await assignMealPlan(clientId, selectedMeal);
      setSelectedMeal('');
      loadAll();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to assign meal plan');
    }
  }

  async function handleUnassignWorkout(assignmentId) {
    try {
      await unassignWorkoutPlan(assignmentId);
      setAssignments((prev) => ({
        ...prev,
        workoutPlans: prev.workoutPlans.filter((a) => a.assignment_id !== assignmentId),
      }));
    } catch {
      setError('Failed to unassign workout plan');
    }
  }

  async function handleUnassignMeal(assignmentId) {
    try {
      await unassignMealPlan(assignmentId);
      setAssignments((prev) => ({
        ...prev,
        mealPlans: prev.mealPlans.filter((a) => a.assignment_id !== assignmentId),
      }));
    } catch {
      setError('Failed to unassign meal plan');
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <Link to="/coach/clients" className="flex items-center gap-2 text-text-muted hover:text-white mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Clients
      </Link>

      {error && <p className="text-primary mb-4">{error}</p>}

      {client && (
        <>
          <div className="bg-surface/60 border border-white/10 rounded-2xl p-8 mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">{client.name}</h1>
            <p className="text-text-muted mb-6">{client.email}</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-text-muted text-xs mb-1">Goal</div>
                <div className="text-white capitalize">{client.goal?.replace('_', ' ') || 'Not set'}</div>
              </div>
              <div>
                <div className="text-text-muted text-xs mb-1">Height</div>
                <div className="text-white">{client.height_cm ? `${client.height_cm} cm` : 'Not set'}</div>
              </div>
              <div>
                <div className="text-text-muted text-xs mb-1">Weight</div>
                <div className="text-white">{client.current_weight_kg ? `${client.current_weight_kg} kg` : 'Not set'}</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Workout Plans Column */}
            <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="text-primary" size={20} />
                <h2 className="text-white font-semibold">Assigned Workout Plans</h2>
              </div>

              <form onSubmit={handleAssignWorkout} className="flex gap-2 mb-4">
                <select
                  value={selectedWorkout}
                  onChange={(e) => setSelectedWorkout(e.target.value)}
                  className="flex-1 p-2 rounded-lg bg-black/30 text-white border border-white/10 text-sm"
                >
                  <option value="">Select a workout plan...</option>
                  {myWorkoutPlans.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
                <button type="submit" className="px-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white">
                  <Plus size={16} />
                </button>
              </form>

              <div className="space-y-2">
                {assignments.workoutPlans.map((a) => (
                  <div key={a.assignment_id} className="flex items-center justify-between bg-black/20 rounded-lg p-3">
                    <div>
                      <div className="text-white text-sm">{a.title}</div>
                      <div className="text-text-muted text-xs capitalize">{a.category}</div>
                    </div>
                    <button onClick={() => handleUnassignWorkout(a.assignment_id)}>
                      <X className="text-text-muted hover:text-primary" size={16} />
                    </button>
                  </div>
                ))}
                {assignments.workoutPlans.length === 0 && (
                  <p className="text-text-muted text-sm text-center py-4">No workout plans assigned yet.</p>
                )}
              </div>
            </div>

            {/* Meal Plans Column */}
            <div className="bg-surface/60 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Apple className="text-primary" size={20} />
                <h2 className="text-white font-semibold">Assigned Meal Plans</h2>
              </div>

              <form onSubmit={handleAssignMeal} className="flex gap-2 mb-4">
                <select
                  value={selectedMeal}
                  onChange={(e) => setSelectedMeal(e.target.value)}
                  className="flex-1 p-2 rounded-lg bg-black/30 text-white border border-white/10 text-sm"
                >
                  <option value="">Select a meal plan...</option>
                  {myMealPlans.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
                <button type="submit" className="px-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white">
                  <Plus size={16} />
                </button>
              </form>

              <div className="space-y-2">
                {assignments.mealPlans.map((a) => (
                  <div key={a.assignment_id} className="flex items-center justify-between bg-black/20 rounded-lg p-3">
                    <div>
                      <div className="text-white text-sm">{a.title}</div>
                      <div className="text-text-muted text-xs capitalize">{a.category?.replace('_', ' ')}</div>
                    </div>
                    <button onClick={() => handleUnassignMeal(a.assignment_id)}>
                      <X className="text-text-muted hover:text-primary" size={16} />
                    </button>
                  </div>
                ))}
                {assignments.mealPlans.length === 0 && (
                  <p className="text-text-muted text-sm text-center py-4">No meal plans assigned yet.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default ClientDetail;