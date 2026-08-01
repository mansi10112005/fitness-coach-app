import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyMealPlanDetail } from '../../services/clientService';

function MealPlanView() {
  const { planId } = useParams();
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyMealPlanDetail(planId)
      .then((res) => setPlan(res.data))
      .catch(() => setError('Plan not found or not assigned to you'));
  }, [planId]);

  return (
    <DashboardLayout navItems={clientNavItems}>
      <Link to="/client/meal-plan" className="flex items-center gap-2 text-text-muted hover:text-white mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Meal Plans
      </Link>

      {error && <p className="text-primary">{error}</p>}

      {plan && (
        <>
          <h1 className="text-3xl font-bold text-white mb-1">{plan.title}</h1>
          <p className="text-text-muted mb-8 capitalize">{plan.category?.replace('_', ' ')}</p>

          <div className="space-y-3">
            {plan.meals.map((meal) => (
              <div key={meal.id} className="bg-surface/60 border border-white/10 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-white font-medium">{meal.name}</h3>
                  <span className="px-2 py-0.5 rounded-md bg-white/5 text-text-muted text-xs capitalize">{meal.meal_timing}</span>
                </div>
                <div className="text-text-muted text-xs flex gap-3 flex-wrap mb-2">
                  {meal.calories && <span>{meal.calories} cal</span>}
                  {meal.protein_g && <span>{meal.protein_g}g protein</span>}
                  {meal.carbs_g && <span>{meal.carbs_g}g carbs</span>}
                  {meal.fat_g && <span>{meal.fat_g}g fat</span>}
                </div>
                {meal.ingredients && (
                  <p className="text-text-muted text-sm mb-1"><span className="text-white">Ingredients:</span> {meal.ingredients}</p>
                )}
                {meal.recipe && (
                  <p className="text-text-muted text-sm"><span className="text-white">Recipe:</span> {meal.recipe}</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default MealPlanView;