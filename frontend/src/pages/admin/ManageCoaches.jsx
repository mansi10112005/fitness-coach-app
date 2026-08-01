import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, LayoutDashboard, Users } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { getAllCoaches, approveCoach, deleteCoach } from '../../services/adminService';
import { adminNavItems } from '../../config/adminNav';

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Manage Coaches', path: '/admin/coaches', icon: Users },
];

function ManageCoaches() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCoaches();
  }, []);

  function loadCoaches() {
    setLoading(true);
    getAllCoaches()
      .then((res) => setCoaches(res.data))
      .catch(() => setError('Failed to load coaches'))
      .finally(() => setLoading(false));
  }

  async function handleApprove(id) {
    try {
      await approveCoach(id);
      setCoaches((prev) => prev.map((c) => (c.id === id ? { ...c, is_approved: 1 } : c)));
    } catch {
      setError('Failed to approve coach');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Remove this coach? This cannot be undone.')) return;
    try {
      await deleteCoach(id);
      setCoaches((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError('Failed to remove coach');
    }
  }

  return (
    <DashboardLayout navItems={navItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Manage Coaches</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}

      {!loading && (
        <div className="bg-surface/60 border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-text-muted text-left">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Specialization</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coaches.map((coach) => (
                <tr key={coach.id} className="border-t border-white/5">
                  <td className="p-4 text-white">{coach.name}</td>
                  <td className="p-4 text-text-muted">{coach.email}</td>
                  <td className="p-4 text-text-muted">{coach.specialization || '—'}</td>
                  <td className="p-4">
                    {coach.is_approved ? (
                      <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs">Approved</span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs">Pending</span>
                    )}
                  </td>
                  <td className="p-4 flex gap-3">
                    {!coach.is_approved && (
                      <button onClick={() => handleApprove(coach.id)} title="Approve">
                        <CheckCircle className="text-secondary hover:opacity-70" size={20} />
                      </button>
                    )}
                    <button onClick={() => handleDelete(coach.id)} title="Remove">
                      <XCircle className="text-primary hover:opacity-70" size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {coaches.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-text-muted">No coaches yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}

export default ManageCoaches;