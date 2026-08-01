import { useEffect, useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { adminNavItems } from '../../config/adminNav';
import { getAllPayments } from '../../services/planService';

const statusStyles = {
  completed: 'bg-secondary/20 text-secondary',
  pending: 'bg-yellow-500/20 text-yellow-400',
  failed: 'bg-primary/20 text-primary',
};

function ManagePayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAllPayments()
      .then((res) => setPayments(res.data))
      .catch(() => setError('Failed to load payments'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout navItems={adminNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Payments</h1>

      {error && <p className="text-primary mb-4">{error}</p>}
      {loading && <p className="text-text-muted">Loading...</p>}

      {!loading && (
        <div className="bg-surface/60 border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-white/5 text-text-muted text-left">
              <tr>
                <th className="p-4">Client</th>
                <th className="p-4">Plan</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-t border-white/5">
                  <td className="p-4 text-white">{p.client_name}</td>
                  <td className="p-4 text-text-muted">{p.plan_name}</td>
                  <td className="p-4 text-white">${p.amount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 text-text-muted">
                    {new Date(p.paid_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-text-muted">No payments yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}

export default ManagePayments;