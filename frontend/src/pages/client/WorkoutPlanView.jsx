import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyWorkoutPlanDetail } from '../../services/clientService';

function WorkoutPlanView() {
  const { planId } = useParams();
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyWorkoutPlanDetail(planId)
      .then((res) => setPlan(res.data))
      .catch(() => setError('Plan not found or not assigned to you'));
  }, [planId]);

  return (
    <DashboardLayout navItems={clientNavItems}>
      <Link to="/client/workout-plan" className="flex items-center gap-2 text-text-muted hover:text-white mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Workout Plans
      </Link>

      {error && <p className="text-primary">{error}</p>}

      {plan && (
        <>
          <h1 className="text-3xl font-bold text-white mb-1">{plan.title}</h1>
          <p className="text-text-muted mb-8 capitalize">{plan.category} · {plan.description}</p>

          <div className="space-y-3">
            {plan.exercises.map((ex) => (
              <div key={ex.id} className="bg-surface/60 border border-white/10 rounded-xl p-5">
                <h3 className="text-white font-medium mb-2">{ex.name}</h3>
                <div className="text-text-muted text-xs flex gap-3 flex-wrap mb-2">
                  {ex.sets && <span>{ex.sets} sets</span>}
                  {ex.reps && <span>{ex.reps} reps</span>}
                  {ex.rest_seconds && <span>{ex.rest_seconds}s rest</span>}
                  {ex.calories_burned && <span>{ex.calories_burned} cal</span>}
                  {ex.equipment && <span>{ex.equipment}</span>}
                  <span className="capitalize">{ex.difficulty}</span>
                </div>
                {ex.instructions && <p className="text-text-muted text-sm">{ex.instructions}</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default WorkoutPlanView;