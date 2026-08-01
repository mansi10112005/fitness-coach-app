import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getAssignedClients } from '../../services/coachService';

function MyClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAssignedClients()
      .then((res) => setClients(res.data))
      .catch(() => setError('Failed to load clients'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout navItems={coachNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">My Clients</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}

      {!loading && (
        <div className="bg-surface/60 border border-white/10 rounded-2xl overflow-hidden">
          {clients.map((client) => (
            <Link
              key={client.id}
              to={`/coach/clients/${client.id}`}
              className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
            >
              <div>
                <div className="text-white text-sm font-medium">{client.name}</div>
                <div className="text-text-muted text-xs">{client.email}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-text-muted text-xs capitalize">
                  {client.goal?.replace('_', ' ') || 'No goal set'}
                </span>
                <ChevronRight className="text-text-muted" size={18} />
              </div>
            </Link>
          ))}
          {clients.length === 0 && (
            <p className="p-8 text-center text-text-muted">No clients assigned yet.</p>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

export default MyClients;