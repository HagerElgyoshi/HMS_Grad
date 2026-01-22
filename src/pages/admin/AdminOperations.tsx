import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building, Calendar, Bed, Stethoscope, Pill, FileText, Activity, ClipboardList, LayoutDashboard, User, CheckCircle } from 'lucide-react';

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

const operations = [
  { id: '1', patient: 'Jane Doe', surgery: 'Appendectomy', surgeon: 'Dr. Wilson', date: '2024-12-15', status: 'Completed' },
  { id: '2', patient: 'Bob Martin', surgery: 'Knee Replacement', surgeon: 'Dr. Brown', date: '2024-12-18', status: 'Completed' },
];

const AdminOperations = () => {
  return (
    <DashboardLayout navItems={adminNavItems} title="Operations">
      <PageHeader title="Operation Reports" description="View all surgical operation reports" />
      <div className="space-y-4">
        {operations.map((op) => (
          <Card key={op.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-success/10 rounded-lg">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
                <div>
                  <h3 className="font-medium">{op.surgery}</h3>
                  <p className="text-sm text-muted-foreground">Patient: {op.patient} • Surgeon: {op.surgeon}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{op.date}</p>
                <p className="text-sm text-success">{op.status}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminOperations;
