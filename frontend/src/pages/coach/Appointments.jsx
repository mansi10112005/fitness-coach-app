import { useEffect, useState } from 'react';
import { Plus, Trash2, CalendarClock } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { coachNavItems } from '../../config/coachNav';
import { getAssignedClients } from '../../services/coachService';
import { getMyAppointments, createAppointment, updateAppointmentStatus, deleteAppointment } from '../../services/appointmentService';

const statusStyles = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  confirmed: 'bg-secondary/20 text-secondary',
  completed: 'bg-blue-500/20 text-blue-400',
  cancelled: 'bg-primary/20 text-primary',
};

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ clientId: '', appointmentDate: '', notes: '' });

  useEffect(() => {
    loadAll();
  }, []);

  function loadAll() {
    Promise.all([getMyAppointments(), getAssignedClients()])
      .then(([apptRes, clientRes]) => {
        setAppointments(apptRes.data);
        setClients(clientRes.data);
      })
      .catch(() => setError('Failed to load appointments'));
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      await createAppointment(form);
      setForm({ clientId: '', appointmentDate: '', notes: '' });
      setShowForm(false);
      loadAll();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to schedule appointment');
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    } catch {
      setError('Failed to update status');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await deleteAppointment(id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
    } catch {
      setError('Failed to delete appointment');
    }
  }

  return (
    <DashboardLayout navItems={coachNavItems}>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Appointments</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
        >
          <Plus size={18} /> Schedule
        </button>
      </div>

      {error && <p className="text-primary mb-4">{error}</p>}

      {showForm && (
        <form onSubmit={handleCreate} className="bg-surface/60 border border-white/10 rounded-2xl p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <select
              value={form.clientId}
              onChange={(e) => setForm({ ...form, clientId: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            >
              <option value="">Select a client...</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input
              type="datetime-local"
              value={form.appointmentDate}
              onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
              className="p-3 rounded-lg bg-black/30 text-white border border-white/10"
              required
            />
          </div>
          <textarea
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full p-3 rounded-lg bg-black/30 text-white border border-white/10 mb-4"
            rows={2}
          />
          <button type="submit" className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium">
            Schedule Appointment
          </button>
        </form>
      )}

      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.id} className="bg-surface/60 border border-white/10 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CalendarClock className="text-primary" size={20} />
              <div>
                <div className="text-white font-medium text-sm">{appt.client_name}</div>
                <div className="text-text-muted text-xs">
                  {new Date(appt.appointment_date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                </div>
                {appt.notes && <div className="text-text-muted text-xs mt-1">{appt.notes}</div>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={appt.status}
                onChange={(e) => handleStatusChange(appt.id, e.target.value)}
                className={`px-3 py-1 rounded-full text-xs border-0 ${statusStyles[appt.status]}`}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <button onClick={() => handleDelete(appt.id)}>
                <Trash2 className="text-text-muted hover:text-primary" size={16} />
              </button>
            </div>
          </div>
        ))}
        {appointments.length === 0 && !showForm && (
          <p className="text-text-muted text-center py-8">No appointments scheduled yet.</p>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Appointments;