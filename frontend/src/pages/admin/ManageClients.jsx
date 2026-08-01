import { useEffect, useState } from 'react';
import { XCircle, UserPlus2 } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { adminNavItems } from '../../config/adminNav';
import { getAllClients, getApprovedCoachesList, assignClientCoach, deleteClient } from '../../services/adminService';

function ManageClients() {
  const [clients, setClients] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getAllClients(), getApprovedCoachesList()])
      .then(([clientsRes, coachesRes]) => {
        setClients(clientsRes.data);
        setCoaches(coachesRes.data);
      })
      .catch(() => setError('Failed to load clients'))
      .finally(() => setLoading(false));
  }, []);

  async function handleAssign(clientId, coachId) {
    try {
      await assignClientCoach(clientId, coachId);
      const coach = coaches.find((c) => c.id === Number(coachId));
      setClients((prev) =>
        prev.map((c) =>
          c.id === clientId ? { ...c, coach_id: Number(coachId), coach_name: coach?.name } : c
        )
      );
    } catch {
      setError('Failed to assign coach');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Remove this client? This cannot be undone.')) return;
    try {
      await deleteClient(id);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError('Failed to remove client');
    }
  }

  return (
    <DashboardLayout navItems={adminNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Manage Clients</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}

      {!loading && (
        <div className="bg-surface/60 border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-text-muted text-left">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Assigned Coach</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id} className="border-t border-white/5">
                  <td className="p-4 text-white">{client.name}</td>
                  <td className="p-4 text-text-muted">{client.email}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <UserPlus2 className="text-primary" size={16} />
                      <select
                        value={client.coach_id || ''}
                        onChange={(e) => handleAssign(client.id, e.target.value)}
                        className="bg-black/30 text-white text-sm rounded-lg border border-white/10 p-2"
                      >
                        <option value="">Unassigned</option>
                        {coaches.map((coach) => (
                          <option key={coach.id} value={coach.id}>{coach.name}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="p-4">
                    <button onClick={() => handleDelete(client.id)} title="Remove">
                      <XCircle className="text-primary hover:opacity-70" size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-text-muted">No clients yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}

export default ManageClients;