import { useEffect, useState } from 'react';
import { Dumbbell, Apple, UserCheck } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyProfile, getMyAssignedPlans } from '../../services/clientService';

function ClientDashboard() {
  const [profile, setProfile] = useState(null);
  const [plans, setPlans] = useState({ workoutPlans: [], mealPlans: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getMyProfile(), getMyAssignedPlans()])
      .then(([profileRes, plansRes]) => {
        setProfile(profileRes.data);
        setPlans(plansRes.data);
      })
      .catch(() => setError('Failed to load dashboard'));
  }, []);

  return (
    <DashboardLayout navItems={clientNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Welcome back{profile ? `, ${profile.name.split(' ')[0]}` : ''}</h1>

      {error && <p className="text-primary mb-4">{error}</p>}

      {profile && (
        <>
          <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 mb-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <UserCheck className="text-white" size={20} />
            </div>
            <div>
              <div className="text-text-muted text-xs">Your Coach</div>
              <div className="text-white font-medium">
                {profile.coach_name || 'No coach assigned yet — contact support'}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="text-primary" size={20} />
                <h2 className="text-white font-semibold">Workout Plans</h2>
              </div>
              {plans.workoutPlans.map((p) => (
                <div key={p.assignment_id} className="border-b border-white/5 py-3 last:border-0">
                  <div className="text-white text-sm">{p.title}</div>
                  <div className="text-text-muted text-xs capitalize">{p.category}</div>
                </div>
              ))}
              {plans.workoutPlans.length === 0 && (
                <p className="text-text-muted text-sm py-4">No workout plan assigned yet.</p>
              )}
            </div>

            <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Apple className="text-primary" size={20} />
                <h2 className="text-white font-semibold">Meal Plans</h2>
              </div>
              {plans.mealPlans.map((p) => (
                <div key={p.assignment_id} className="border-b border-white/5 py-3 last:border-0">
                  <div className="text-white text-sm">{p.title}</div>
                  <div className="text-text-muted text-xs capitalize">{p.category?.replace('_', ' ')}</div>
                </div>
              ))}
              {plans.mealPlans.length === 0 && (
                <p className="text-text-muted text-sm py-4">No meal plan assigned yet.</p>
              )}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default ClientDashboard;