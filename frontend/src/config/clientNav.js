import { LayoutDashboard, Dumbbell, Apple, TrendingUp, CalendarClock, MessageCircle } from 'lucide-react';

export const clientNavItems = [
  { label: 'Dashboard', path: '/client/dashboard', icon: LayoutDashboard },
  { label: 'Workout Plan', path: '/client/workout-plan', icon: Dumbbell },
  { label: 'Meal Plan', path: '/client/meal-plan', icon: Apple },
  { label: 'Progress Tracker', path: '/client/progress', icon: TrendingUp },
  { label: 'Appointments', path: '/client/appointments', icon: CalendarClock },
  { label: 'Messages', path: '/client/chat', icon: MessageCircle },
];