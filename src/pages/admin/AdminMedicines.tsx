import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { mockMedicines } from '@/data/mockData';
import { Medicine } from '@/types';
import { Users, Building, Calendar, Bed, Stethoscope, Pill, FileText, Activity, ClipboardList, LayoutDashboard, User } from 'lucide-react';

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

const AdminMedicines = () => {
  const columns = [
    { key: 'name', header: 'Medicine' },
    { key: 'category', header: 'Category' },
    { key: 'manufacturer', header: 'Manufacturer' },
    { key: 'stock', header: 'Stock' },
    { key: 'price', header: 'Price', render: (med: Medicine) => `$${med.price.toFixed(2)}` },
    { key: 'expiryDate', header: 'Expiry Date' },
    { key: 'status', header: 'Status', render: (med: Medicine) => <StatusBadge status={med.status} /> },
  ];

  return (
    <DashboardLayout navItems={adminNavItems} title="Medicine Stock">
      <PageHeader title="Medicine Stock" description="View current medicine inventory" />
      <DataTable data={mockMedicines} columns={columns} />
    </DashboardLayout>
  );
};

export default AdminMedicines;
