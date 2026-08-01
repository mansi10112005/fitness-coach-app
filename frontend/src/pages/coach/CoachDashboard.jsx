import { useEffect, useState } from 'react';
import { Users, Dumbbell, Apple, CalendarClock } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getCoachStats, getAssignedClients } from '../../services/coachService';

function CoachDashboard() {
  const [stats, setStats] = useState(null);
  const [clients, setClients] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getCoachStats(), getAssignedClients()])
      .then(([statsRes, clientsRes]) => {
        setStats(statsRes.data);
        setClients(clientsRes.data);
      })
      .catch(() => setError('Failed to load dashboard'));
  }, []);

  const cards = stats
    ? [
        { label: 'My Clients', value: stats.totalClients, icon: Users },
        { label: 'Workout Plans', value: stats.totalWorkoutPlans, icon: Dumbbell },
        { label: 'Meal Plans', value: stats.totalMealPlans, icon: Apple },
        { label: 'Upcoming Appointments', value: stats.upcomingAppointments, icon: CalendarClock },
      ]
    : [];

  return (
    <DashboardLayout navItems={coachNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Coach Overview</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {!stats && !error && <p className="text-text-muted">Loading...</p>}

      {stats && (
        <>
          <div className="grid md:grid-cols-4 gap-6 mb-10">
            {cards.map((card) => (
              <div key={card.label} className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <card.icon className="text-primary mb-3" size={24} />
                <div className="text-2xl font-bold text-white">{card.value}</div>
                <div className="text-text-muted text-sm">{card.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <h2 className="text-white font-semibold mb-6">Recent Clients</h2>
            <div className="space-y-3">
              {clients.slice(0, 5).map((client) => (
                <div key={client.id} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0">
                  <div>
                    <div className="text-white text-sm font-medium">{client.name}</div>
                    <div className="text-text-muted text-xs">{client.email}</div>
                  </div>
                  <span className="text-text-muted text-xs capitalize">{client.goal?.replace('_', ' ') || 'No goal set'}</span>
                </div>
              ))}
              {clients.length === 0 && <p className="text-text-muted text-sm">No clients assigned yet.</p>}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default CoachDashboard;