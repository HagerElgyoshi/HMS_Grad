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
import { Appointment } from '@/types';
import { mockDepartments, mockUsers } from '@/data/mockData';
import { toast } from 'sonner';
import { LayoutDashboard, UserPlus, Search, Calendar, LogOut, User, Plus, Check, X } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/receptionist', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Register Patient', path: '/receptionist/register', icon: <UserPlus className="h-5 w-5" /> },
  { label: 'Search Patient', path: '/receptionist/search', icon: <Search className="h-5 w-5" /> },
  { label: 'Appointments', path: '/receptionist/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Check Out', path: '/receptionist/checkout', icon: <LogOut className="h-5 w-5" /> },
  { label: 'Profile', path: '/receptionist/profile', icon: <User className="h-5 w-5" /> },
];

const doctors = mockUsers.filter(u => u.role === 'doctor');

const ReceptionistAppointments = () => {
  const { patients, appointments, addAppointment, updateAppointment, addNotification } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    patientId: '',
    department: '',
    doctorId: '',
    date: '',
    time: '',
    type: 'consultation' as 'consultation' | 'follow-up' | 'emergency',
    notes: '',
  });

  const pendingAppointments = appointments.filter(a => a.status === 'pending');
  const allAppointments = appointments;

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.id === formData.patientId);
    const doctor = doctors.find(d => d.id === formData.doctorId);
    
    if (!patient || !doctor) {
      toast.error('Please select a patient and doctor');
      return;
    }

    addAppointment({
      patientId: formData.patientId,
      patientName: patient.name,
      doctorId: formData.doctorId,
      doctorName: doctor.name,
      department: formData.department,
      date: formData.date,
      time: formData.time,
      type: formData.type,
      status: 'confirmed',
      notes: formData.notes,
    });

    // Notify patient
    if (patient.userId) {
      addNotification({
        userId: patient.userId,
        title: 'Appointment Booked',
        message: `Your appointment with ${doctor.name} is scheduled for ${formData.date} at ${formData.time}`,
        type: 'success',
        read: false,
      });
    }

    toast.success('Appointment booked successfully');
    setDialogOpen(false);
    setFormData({ patientId: '', department: '', doctorId: '', date: '', time: '', type: 'consultation', notes: '' });
  };

  const handleAccept = (apt: Appointment) => {
    updateAppointment(apt.id, { status: 'confirmed' });
    toast.success('Appointment confirmed');
  };

  const handleReject = (apt: Appointment) => {
    updateAppointment(apt.id, { status: 'cancelled' });
    toast.info('Appointment rejected');
  };

  const pendingColumns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'type', header: 'Type', render: (a: Appointment) => <span className="capitalize">{a.type}</span> },
    {
      key: 'actions',
      header: 'Actions',
      render: (a: Appointment) => (
        <div className="flex gap-2">
          <Button size="sm" variant="default" onClick={() => handleAccept(a)}>
            <Check className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="destructive" onClick={() => handleReject(a)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const allColumns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'department', header: 'Department' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'status', header: 'Status', render: (a: Appointment) => <StatusBadge status={a.status} /> },
  ];

  return (
    <DashboardLayout navItems={navItems} title="Appointments">
      <PageHeader
        title="Appointment Management"
        description="Book and manage patient appointments"
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" />Book Appointment</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Book New Appointment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateAppointment} className="space-y-4">
                <div>
                  <Label>Patient</Label>
                  <Select onValueChange={(v) => setFormData({ ...formData, patientId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name} ({p.nationalId})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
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
                        <SelectItem key={d.id} value={d.id}>{d.name} - {d.specialty}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Date</Label>
                    <Input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label>Time</Label>
                    <Input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label>Type</Label>
                  <Select onValueChange={(v) => setFormData({ ...formData, type: v as any })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Notes</Label>
                  <Input
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">Book Appointment</Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">Pending Requests ({pendingAppointments.length})</TabsTrigger>
          <TabsTrigger value="all">All Appointments</TabsTrigger>
        </TabsList>
        <TabsContent value="pending">
          <DataTable data={pendingAppointments} columns={pendingColumns} emptyMessage="No pending requests" />
        </TabsContent>
        <TabsContent value="all">
          <DataTable data={allAppointments} columns={allColumns} />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default ReceptionistAppointments;
