import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/shared/StatCard';
import QuickAction from '@/components/shared/QuickAction';
import { useAuth } from '@/contexts/AuthContext';
import {
  Users,
  Building,
  Calendar,
  Bed,
  Stethoscope,
  Pill,
  FileText,
  Activity,
  UserPlus,
  Settings,
  ClipboardList,
  LayoutDashboard,
  User,
} from 'lucide-react';

const adminNavItems = [
  { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Departments', path: '/admin/departments', icon: <Building className="h-5 w-5" /> },
  { label: 'User Accounts', path: '/admin/users', icon: <Users className="h-5 w-5" /> },
  { label: 'Medical Specialties', path: '/admin/specialties', icon: <Stethoscope className="h-5 w-5" /> },
  { label: 'Custom Forms', path: '/admin/forms', icon: <FileText className="h-5 w-5" /> },
  { label: 'Appointments', path: '/admin/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Patient Transactions', path: '/admin/transactions', icon: <ClipboardList className="h-5 w-5" /> },
  { label: 'Beds & Wards', path: '/admin/beds', icon: <Bed className="h-5 w-5" /> },
  { label: 'Medicine Stock', path: '/admin/medicines', icon: <Pill className="h-5 w-5" /> },
  { label: 'Operation Reports', path: '/admin/operations', icon: <Activity className="h-5 w-5" /> },
  { label: 'Diagnosis Reports', path: '/admin/diagnosis', icon: <FileText className="h-5 w-5" /> },
  { label: 'Profile', path: '/admin/profile', icon: <User className="h-5 w-5" /> },
];

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout navItems={adminNavItems} title="Admin Dashboard">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground">Here's an overview of your hospital system.</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Staff"
          value="156"
          icon={<Users className="h-6 w-6" />}
          variant="primary"
          change="+5 this month"
        />
        <StatCard
          title="Departments"
          value="12"
          icon={<Building className="h-6 w-6" />}
          variant="accent"
        />
        <StatCard
          title="Today's Appointments"
          value="48"
          icon={<Calendar className="h-6 w-6" />}
          variant="success"
        />
        <StatCard
          title="Available Beds"
          value="24"
          icon={<Bed className="h-6 w-6" />}
          variant="warning"
          change="of 120 total"
        />
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <QuickAction title="Add User" icon={<UserPlus className="h-5 w-5" />} to="/admin/users" />
        <QuickAction title="Departments" icon={<Building className="h-5 w-5" />} to="/admin/departments" />
        <QuickAction title="View Appointments" icon={<Calendar className="h-5 w-5" />} to="/admin/appointments" />
        <QuickAction title="Manage Beds" icon={<Bed className="h-5 w-5" />} to="/admin/beds" />
        <QuickAction title="Medicine Stock" icon={<Pill className="h-5 w-5" />} to="/admin/medicines" />
        <QuickAction title="Reports" icon={<FileText className="h-5 w-5" />} to="/admin/diagnosis" />
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
