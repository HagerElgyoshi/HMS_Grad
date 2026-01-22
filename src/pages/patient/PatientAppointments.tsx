import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Appointment } from '@/types';
import { mockDepartments, mockUsers } from '@/data/mockData';
import { toast } from 'sonner';
import { LayoutDashboard, Calendar, Pill, Bell, User, ClipboardList, Plus, X } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/patient', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Appointments', path: '/patient/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Prescriptions', path: '/patient/prescriptions', icon: <Pill className="h-5 w-5" /> },
  { label: 'Medical History', path: '/patient/history', icon: <ClipboardList className="h-5 w-5" /> },
  { label: 'Notifications', path: '/patient/notifications', icon: <Bell className="h-5 w-5" /> },
  { label: 'Profile', path: '/patient/profile', icon: <User className="h-5 w-5" /> },
];

const doctors = mockUsers.filter(u => u.role === 'doctor');

const PatientAppointments = () => {
  const { user } = useAuth();
  const { patients, appointments, addAppointment, updateAppointment } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    department: '',
    doctorId: '',
    date: '',
    time: '',
    notes: '',
  });

  const patient = patients.find(p => p.userId === user?.id);
  const myAppointments = patient ? appointments.filter(a => a.patientId === patient.id) : [];
  
  const today = new Date().toISOString().split('T')[0];
  const upcomingAppointments = myAppointments.filter(
    a => a.date >= today && a.status !== 'cancelled'
  );
  const pastAppointments = myAppointments.filter(
    a => a.date < today || a.status === 'completed'
  );

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) {
      toast.error('Patient profile not found');
      return;
    }

    const doctor = doctors.find(d => d.id === formData.doctorId);
    if (!doctor) {
      toast.error('Please select a doctor');
      return;
    }

    addAppointment({
      patientId: patient.id,
      patientName: patient.name,
      doctorId: formData.doctorId,
      doctorName: doctor.name,
      department: formData.department,
      date: formData.date,
      time: formData.time,
      type: 'consultation',
      status: 'pending',
      notes: formData.notes,
    });

    toast.success('Appointment request submitted');
    setDialogOpen(false);
    setFormData({ department: '', doctorId: '', date: '', time: '', notes: '' });
  };

  const handleCancel = (apt: Appointment) => {
    updateAppointment(apt.id, { status: 'cancelled' });
    toast.info('Appointment cancelled');
  };

  const upcomingColumns = [
    { key: 'doctorName', header: 'Doctor' },
    { key: 'department', header: 'Department' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'status', header: 'Status', render: (a: Appointment) => <StatusBadge status={a.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (a: Appointment) => (
        a.status !== 'cancelled' && (
          <Button size="sm" variant="destructive" onClick={() => handleCancel(a)}>
            <X className="h-4 w-4 mr-1" /> Cancel
          </Button>
        )
      ),
    },
  ];

  const pastColumns = [
    { key: 'doctorName', header: 'Doctor' },
    { key: 'department', header: 'Department' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'status', header: 'Status', render: (a: Appointment) => <StatusBadge status={a.status} /> },
  ];

  return (
    <DashboardLayout navItems={navItems} title="My Appointments">
      <PageHeader
        title="My Appointments"
        description="View and manage your appointments"
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" />Request Appointment</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request New Appointment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleRequest} className="space-y-4">
                <div>
                  <Label>Department</Label>
                  <Select onValueChange={(v) => setFormData({ ...formData, department: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockDepartments.map(d => (
                        <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Doctor</Label>
                  <Select onValueChange={(v) => setFormData({ ...formData, doctorId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map(d => (
                        <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Preferred Date</Label>
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={today}
                      required
                    />
                  </div>
                  <div>
                    <Label>Preferred Time</Label>
                    <Input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label>Notes (Optional)</Label>
                  <Input
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Reason for visit"
                  />
                </div>
                <Button type="submit" className="w-full">Submit Request</Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcomingAppointments.length})</TabsTrigger>
          <TabsTrigger value="past">Past Appointments</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <DataTable data={upcomingAppointments} columns={upcomingColumns} emptyMessage="No upcoming appointments" />
        </TabsContent>
        <TabsContent value="past">
          <DataTable data={pastAppointments} columns={pastColumns} emptyMessage="No past appointments" />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default PatientAppointments;
