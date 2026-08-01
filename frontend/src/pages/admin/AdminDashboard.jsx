import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, UserCheck, Clock, DollarSign, LayoutDashboard } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { getDashboardStats } from '../../services/adminService';
import { adminNavItems } from '../../config/adminNav';



function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(() => setError('Failed to load dashboard stats'));
  }, []);

  const cards = stats
    ? [
        { label: 'Total Clients', value: stats.totalClients, icon: Users },
        { label: 'Active Coaches', value: stats.totalCoaches, icon: UserCheck },
        { label: 'Pending Approvals', value: stats.pendingCoaches, icon: Clock },
        { label: 'Total Revenue', value: `$${stats.totalRevenue}`, icon: DollarSign },
      ]
    : [];

  return (
    <DashboardLayout navItems={adminNavItems}>
      <h1 className="text-3xl font-bold text-white mb-8">Admin Overview</h1>

      {error && <p className="text-primary mb-4">{error}</p>}

      {!stats && !error && <p className="text-text-muted">Loading...</p>}

      {stats && (
        <>
          <div className="grid md:grid-cols-4 gap-6 mb-10">
            {cards.map((card) => (
              <div
                key={card.label}
                className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6"
              >
                <card.icon className="text-primary mb-3" size={24} />
                <div className="text-2xl font-bold text-white">{card.value}</div>
                <div className="text-text-muted text-sm">{card.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-surface/60 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <h2 className="text-white font-semibold mb-6">New Client Registrations (6 mo)</h2>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={stats.monthlyGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff1a" />
                <XAxis dataKey="month" stroke="#A0A0A0" />
                <YAxis stroke="#A0A0A0" allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #ffffff1a' }} />
                <Line type="monotone" dataKey="count" stroke="#FF3B30" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default AdminDashboard;