import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, Building, Calendar, Bed, Stethoscope, Pill, FileText, Activity, ClipboardList, LayoutDashboard, User } from 'lucide-react';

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

const forms = [
  { id: '1', name: 'Patient Intake Form', fields: 12 },
  { id: '2', name: 'Consent Form', fields: 5 },
  { id: '3', name: 'Medical History Form', fields: 18 },
];

const AdminForms = () => {
  return (
    <DashboardLayout navItems={adminNavItems} title="Custom Forms">
      <PageHeader 
        title="Custom Medical Forms" 
        description="Create and manage custom forms"
        action={<Button><Plus className="h-4 w-4 mr-2" />Create Form</Button>}
      />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {forms.map((form) => (
          <Card key={form.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                {form.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{form.fields} fields</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminForms;
