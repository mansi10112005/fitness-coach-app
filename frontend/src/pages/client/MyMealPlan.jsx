import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Apple, ChevronRight } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyAssignedPlans } from '../../services/clientService';

function MyMealPlan() {
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyAssignedPlans()
      .then((res) => setPlans(res.data.mealPlans))
      .catch(() => setError('Failed to load meal plans'));
  }, []);

  return (
    <DashboardLayout navItems={clientNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">My Meal Plans</h1>

      {error && <p className="text-primary mb-4">{error}</p>}

      <div className="grid md:grid-cols-2 gap-6">
        {plans.map((p) => (
          <Link
            key={p.assignment_id}
            to={`/client/meal-plan/${p.plan_id}`}
            className="bg-surface/60 border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Apple className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-white font-medium">{p.title}</div>
                <div className="text-text-muted text-xs capitalize">{p.category?.replace('_', ' ')}</div>
              </div>
            </div>
            <ChevronRight className="text-text-muted" size={18} />
          </Link>
        ))}
        {plans.length === 0 && (
          <p className="text-text-muted col-span-2 text-center py-12">
            No meal plans assigned yet. Your coach will assign one soon.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}

export default MyMealPlan;