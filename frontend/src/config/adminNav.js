import { LayoutDashboard, Users, UserCog, CreditCard, Receipt  } from 'lucide-react';

export const adminNavItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Manage Coaches', path: '/admin/coaches', icon: Users },
  { label: 'Manage Clients', path: '/admin/clients', icon: UserCog },
  { label: 'Manage Plans', path: '/admin/plans', icon: CreditCard },
  { label: 'Payments', path: '/admin/payments', icon: Receipt },
];