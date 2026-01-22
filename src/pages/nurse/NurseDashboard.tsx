import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/shared/StatCard';
import ProfileForm from '@/components/shared/ProfileForm';
import { useAuth } from '@/contexts/AuthContext';
import { LayoutDashboard, Users, Pill, User } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/nurse', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Patients', path: '/nurse/patients', icon: <Users className="h-5 w-5" /> },
  { label: 'Medications', path: '/nurse/medications', icon: <Pill className="h-5 w-5" /> },
  { label: 'Profile', path: '/nurse/profile', icon: <User className="h-5 w-5" /> },
];

export const NurseDashboard = () => {
  const { user } = useAuth();
  return (
    <DashboardLayout navItems={navItems} title="Nurse Dashboard">
      <h1 className="text-2xl font-bold mb-2">Welcome, {user?.name}!</h1>
      <p className="text-muted-foreground mb-8">Manage patient care and medications</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Assigned Patients" value="12" icon={<Users className="h-6 w-6" />} variant="primary" />
        <StatCard title="Medications Due" value="8" icon={<Pill className="h-6 w-6" />} variant="warning" />
        <StatCard title="Completed Today" value="15" icon={<Pill className="h-6 w-6" />} variant="success" />
      </div>
    </DashboardLayout>
  );
};

export const NurseProfile = () => (
  <DashboardLayout navItems={navItems} title="Profile"><ProfileForm /></DashboardLayout>
);
