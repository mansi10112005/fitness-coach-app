import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCoaches from './pages/admin/ManageCoaches';
import ManageClients from './pages/admin/ManageClients';
import ManagePlans from './pages/admin/ManagePlans';
import ManagePayments from './pages/admin/ManagePayments';
import CoachDashboard from './pages/coach/CoachDashboard';
import MyClients from './pages/coach/MyClients';
import ClientDetail from './pages/coach/ClientDetail';
import WorkoutPlans from './pages/coach/WorkoutPlans';
import WorkoutPlanDetail from './pages/coach/WorkoutPlanDetail';
import MealPlans from './pages/coach/MealPlans';
import MealPlanDetail from './pages/coach/MealPlanDetail';
import Appointments from './pages/coach/Appointments';
import Chat from './pages/coach/Chat';
import ClientDashboard from './pages/client/ClientDashboard';
import MyWorkoutPlan from './pages/client/MyWorkoutPlan';
import WorkoutPlanView from './pages/client/WorkoutPlanView';
import MyMealPlan from './pages/client/MyMealPlan';
import MealPlanView from './pages/client/MealPlanView';
import ProgressTracker from './pages/client/ProgressTracker';
import MyAppointments from './pages/client/MyAppointments';
import ChatWithCoach from './pages/client/ChatWithCoach';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';



function App() {
  return (
    <Routes>
    <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />



  <Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  }
  />

  <Route
  path="/admin/coaches"
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <ManageCoaches />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/clients"
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <ManageClients />
    </ProtectedRoute>
  }
  />

<Route path="/admin/plans" element={<ProtectedRoute allowedRoles={['admin']}><ManagePlans /></ProtectedRoute>} />
<Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['admin']}><ManagePayments /></ProtectedRoute>} />

<Route
  path="/coach/dashboard"
  element={
    <ProtectedRoute allowedRoles={['coach']}>
      <CoachDashboard />
    </ProtectedRoute>
  }
/>

<Route path="/coach/clients" element={<ProtectedRoute allowedRoles={['coach']}><MyClients /></ProtectedRoute>} />
<Route path="/coach/clients/:clientId" element={<ProtectedRoute allowedRoles={['coach']}><ClientDetail /></ProtectedRoute>} />
<Route path="/coach/workout-plans" element={<ProtectedRoute allowedRoles={['coach']}><WorkoutPlans /></ProtectedRoute>} />
<Route path="/coach/workout-plans/:id" element={<ProtectedRoute allowedRoles={['coach']}><WorkoutPlanDetail /></ProtectedRoute>} />
<Route path="/coach/meal-plans" element={<ProtectedRoute allowedRoles={['coach']}><MealPlans /></ProtectedRoute>} />
<Route path="/coach/meal-plans/:id" element={<ProtectedRoute allowedRoles={['coach']}><MealPlanDetail /></ProtectedRoute>} />
<Route path="/coach/appointments" element={<ProtectedRoute allowedRoles={['coach']}><Appointments /></ProtectedRoute>} />
<Route path="/coach/chat" element={<ProtectedRoute allowedRoles={['coach']}><Chat /></ProtectedRoute>} />
<Route
  path="/client/dashboard"
  element={
    <ProtectedRoute allowedRoles={['client']}>
      <ClientDashboard />
    </ProtectedRoute>
  }
/> 

<Route path="/client/workout-plan" element={<ProtectedRoute allowedRoles={['client']}><MyWorkoutPlan /></ProtectedRoute>} />
<Route path="/client/workout-plan/:planId" element={<ProtectedRoute allowedRoles={['client']}><WorkoutPlanView /></ProtectedRoute>} />
<Route path="/client/meal-plan" element={<ProtectedRoute allowedRoles={['client']}><MyMealPlan /></ProtectedRoute>} />
<Route path="/client/meal-plan/:planId" element={<ProtectedRoute allowedRoles={['client']}><MealPlanView /></ProtectedRoute>} />
<Route path="/client/progress" element={<ProtectedRoute allowedRoles={['client']}><ProgressTracker /></ProtectedRoute>} />
<Route path="/client/appointments" element={<ProtectedRoute allowedRoles={['client']}><MyAppointments /></ProtectedRoute>} />
<Route path="/client/chat" element={<ProtectedRoute allowedRoles={['client']}><ChatWithCoach /></ProtectedRoute>} />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password/:token" element={<ResetPassword />} />

    </Routes>
  );
}

export default App;