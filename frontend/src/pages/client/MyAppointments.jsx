import { useEffect, useState } from 'react';
import { Plus, CalendarClock, X } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { clientNavItems } from '../../config/clientNav';
import { getMyAppointmentsAsClient, bookAppointment, cancelMyAppointment } from '../../services/clientService';

const statusStyles = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  confirmed: 'bg-secondary/20 text-secondary',
  completed: 'bg-blue-500/20 text-blue-400',
  cancelled: 'bg-primary/20 text-primary',
};

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ appointmentDate: '', notes: '' });

  useEffect(() => {
    loadAppointments();
  }, []);

  function loadAppointments() {
    getMyAppointmentsAsClient()
      .then((res) => setAppointments(res.data))
      .catch(() => setError('Failed to load appointments'));
  }

  async function handleBook(e) {
    e.preventDefault();
    try {
      await bookAppointment(form);
      setForm({ appointmentDate: '', notes: '' });
      setShowForm(false);
      loadAppointments();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to book appointment');
    }
  }

  async function handleCancel(id) {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await cancelMyAppointment(id);
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'cancelled' } : a)));
    } catch {
      setError('Failed to cancel appointment');
    }
  }

  return (
    <DashboardLayout navItems={clientNavItems}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">My Appointments</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
        >
          <Plus size={18} /> Book Appointment
        </button>
      </div>

      {error && <p className="text-primary mb-4">{error}</p>}

      {showForm && (
        <form onSubmit={handleBook} className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-8">
          <div className="mb-4">
            <input
              type="datetime-local"
              value={form.appointmentDate}
              onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
              className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
          </div>
          <textarea
            placeholder="What would you like to discuss? (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4"
            rows={2}
          />
          <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
            Request Appointment
          </button>
        </form>
      )}

      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.id} className="bg-surface/60 border border-white/10 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CalendarClock className="text-primary" size={20} />
              <div>
                <div className="text-white font-medium text-sm">with {appt.coach_name}</div>
                <div className="text-text-muted text-xs">
                  {new Date(appt.appointment_date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                </div>
                {appt.notes && <div className="text-text-muted text-xs mt-1">{appt.notes}</div>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs capitalize ${statusStyles[appt.status]}`}>
                {appt.status}
              </span>
              {(appt.status === 'pending' || appt.status === 'confirmed') && (
                <button onClick={() => handleCancel(appt.id)}>
                  <X className="text-text-muted hover:text-primary" size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
        {appointments.length === 0 && !showForm && (
          <p className="text-text-muted text-center py-8">No appointments yet.</p>
        )}
      </div>
    </DashboardLayout>
  );
}

export default MyAppointments;