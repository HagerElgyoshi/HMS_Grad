import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { mockBeds, mockWards } from '@/data/mockData';
import { Bed } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building, Calendar, Bed as BedIcon, Stethoscope, Pill, FileText, Activity, ClipboardList, LayoutDashboard, User } from 'lucide-react';

const adminNavItems = [
  { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Departments', path: '/admin/departments', icon: <Building className="h-5 w-5" /> },
  { label: 'User Accounts', path: '/admin/users', icon: <Users className="h-5 w-5" /> },
  { label: 'Medical Specialties', path: '/admin/specialties', icon: <Stethoscope className="h-5 w-5" /> },
  { label: 'Custom Forms', path: '/admin/forms', icon: <FileText className="h-5 w-5" /> },
  { label: 'Appointments', path: '/admin/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Patient Transactions', path: '/admin/transactions', icon: <ClipboardList className="h-5 w-5" /> },
  { label: 'Beds & Wards', path: '/admin/beds', icon: <BedIcon className="h-5 w-5" /> },
  { label: 'Medicine Stock', path: '/admin/medicines', icon: <Pill className="h-5 w-5" /> },
  { label: 'Operation Reports', path: '/admin/operations', icon: <Activity className="h-5 w-5" /> },
  { label: 'Diagnosis Reports', path: '/admin/diagnosis', icon: <FileText className="h-5 w-5" /> },
  { label: 'Profile', path: '/admin/profile', icon: <User className="h-5 w-5" /> },
];

const AdminBeds = () => {
  const bedColumns = [
    { key: 'bedNumber', header: 'Bed Number' },
    { key: 'wardName', header: 'Ward' },
    { key: 'status', header: 'Status', render: (bed: Bed) => <StatusBadge status={bed.status} /> },
    { key: 'patientName', header: 'Patient', render: (bed: Bed) => bed.patientName || '-' },
  ];

  return (
    <DashboardLayout navItems={adminNavItems} title="Beds & Wards">
      <PageHeader title="Beds & Wards Management" description="Manage hospital beds and wards" />
      
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        {mockWards.map((ward) => (
          <Card key={ward.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{ward.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">{ward.availableBeds}/{ward.totalBeds}</p>
              <p className="text-sm text-muted-foreground">Available beds</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <DataTable data={mockBeds} columns={bedColumns} />
    </DashboardLayout>
  );
};

export default AdminBeds;
