import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { mockDepartments } from '@/data/mockData';
import { Department } from '@/types';
import { toast } from 'sonner';
import { Plus, Edit, Users, Building, Calendar, Bed, Stethoscope, Pill, FileText, Activity, ClipboardList, LayoutDashboard, User } from 'lucide-react';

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

const AdminDepartments = () => {
  const [departments, setDepartments] = useState(mockDepartments);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', head: '', description: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const dept: Department = {
      id: String(departments.length + 1),
      ...newDept,
      staffCount: 0,
      status: 'active',
    };
    setDepartments([...departments, dept]);
    setDialogOpen(false);
    setNewDept({ name: '', head: '', description: '' });
    toast.success('Department created successfully');
  };

  const columns = [
    { key: 'name', header: 'Department Name' },
    { key: 'head', header: 'Head of Department' },
    { key: 'staffCount', header: 'Staff Count' },
    { key: 'description', header: 'Description' },
    { key: 'status', header: 'Status', render: (dept: Department) => <StatusBadge status={dept.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <Button variant="ghost" size="sm">
          <Edit className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={adminNavItems} title="Departments">
      <PageHeader
        title="Departments"
        description="Manage hospital departments"
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Department</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <Label>Department Name</Label>
                  <Input
                    value={newDept.name}
                    onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Head of Department</Label>
                  <Input
                    value={newDept.head}
                    onChange={(e) => setNewDept({ ...newDept, head: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={newDept.description}
                    onChange={(e) => setNewDept({ ...newDept, description: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">Create Department</Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      <DataTable data={departments} columns={columns} />
    </DashboardLayout>
  );
};

export default AdminDepartments;
