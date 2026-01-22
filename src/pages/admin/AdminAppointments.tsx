import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { mockAppointments } from '@/data/mockData';
import { Appointment } from '@/types';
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

const AdminAppointments = () => {
  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'department', header: 'Department' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'type', header: 'Type', render: (apt: Appointment) => <span className="capitalize">{apt.type}</span> },
    { key: 'status', header: 'Status', render: (apt: Appointment) => <StatusBadge status={apt.status} /> },
  ];

  return (
    <DashboardLayout navItems={adminNavItems} title="Appointments">
      <PageHeader title="All Appointments" description="View all scheduled appointments" />
      <DataTable data={mockAppointments} columns={columns} />
    </DashboardLayout>
  );
};

export default AdminAppointments;
