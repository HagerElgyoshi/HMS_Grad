import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { doctorNavItems } from './DoctorDashboard';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Appointment } from '@/types';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DoctorAppointments = () => {
  const { user } = useAuth();
  const { appointments, updateAppointment, addNotification, patients } = useData();

  const doctorAppointments = user ? appointments.filter(a => a.doctorId === user.id) : [];
  const pendingAppointments = doctorAppointments.filter(a => a.status === 'pending');
  const confirmedAppointments = doctorAppointments.filter(a => a.status === 'confirmed');
  const completedAppointments = doctorAppointments.filter(a => a.status === 'completed');

  const handleApprove = (appointment: Appointment) => {
    updateAppointment(appointment.id, { status: 'confirmed' });
    
    const patient = patients.find(p => p.id === appointment.patientId);
    if (patient?.userId) {
      addNotification({
        userId: patient.userId,
        title: 'Appointment Confirmed',
        message: `Your appointment with ${appointment.doctorName} on ${appointment.date} at ${appointment.time} has been confirmed.`,
        type: 'success',
        read: false,
      });
    }
    
    toast.success('Appointment approved');
  };

  const handleReject = (appointment: Appointment) => {
    updateAppointment(appointment.id, { status: 'cancelled' });
    
    const patient = patients.find(p => p.id === appointment.patientId);
    if (patient?.userId) {
      addNotification({
        userId: patient.userId,
        title: 'Appointment Cancelled',
        message: `Your appointment request with ${appointment.doctorName} on ${appointment.date} has been cancelled.`,
        type: 'error',
        read: false,
      });
    }
    
    toast.success('Appointment rejected');
  };

  const handleComplete = (appointment: Appointment) => {
    updateAppointment(appointment.id, { status: 'completed' });
    toast.success('Appointment marked as completed');
  };

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'date', header: 'Date' },
    { key: 'time', header: 'Time' },
    { key: 'type', header: 'Type', render: (a: Appointment) => <span className="capitalize">{a.type}</span> },
    { key: 'status', header: 'Status', render: (a: Appointment) => <StatusBadge status={a.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (a: Appointment) => (
        <div className="flex gap-2">
          {a.status === 'pending' && (
            <>
              <Button variant="ghost" size="sm" onClick={() => handleApprove(a)} className="text-success hover:text-success">
                <CheckCircle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleReject(a)} className="text-destructive hover:text-destructive">
                <XCircle className="h-4 w-4" />
              </Button>
            </>
          )}
          {a.status === 'confirmed' && (
            <Button variant="ghost" size="sm" onClick={() => handleComplete(a)}>
              <Clock className="h-4 w-4 mr-1" />
              Complete
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={doctorNavItems} title="Appointments">
      <PageHeader title="Appointments" description="Manage your patient appointments" />

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="pending">
            Pending ({pendingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="confirmed">
            Confirmed ({confirmedAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedAppointments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <DataTable data={pendingAppointments} columns={columns} emptyMessage="No pending appointments" />
        </TabsContent>

        <TabsContent value="confirmed">
          <DataTable data={confirmedAppointments} columns={columns} emptyMessage="No confirmed appointments" />
        </TabsContent>

        <TabsContent value="completed">
          <DataTable data={completedAppointments} columns={columns.filter(c => c.key !== 'actions')} emptyMessage="No completed appointments" />
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default DoctorAppointments;
