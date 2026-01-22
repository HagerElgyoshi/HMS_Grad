import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatusBadge from '@/components/shared/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { LayoutDashboard, Calendar, Pill, Bell, User, ClipboardList } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/patient', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Appointments', path: '/patient/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Prescriptions', path: '/patient/prescriptions', icon: <Pill className="h-5 w-5" /> },
  { label: 'Medical History', path: '/patient/history', icon: <ClipboardList className="h-5 w-5" /> },
  { label: 'Notifications', path: '/patient/notifications', icon: <Bell className="h-5 w-5" /> },
  { label: 'Profile', path: '/patient/profile', icon: <User className="h-5 w-5" /> },
];

const PatientPrescriptions = () => {
  const { user } = useAuth();
  const { patients, prescriptions } = useData();

  const patient = patients.find(p => p.userId === user?.id);
  const myPrescriptions = patient ? prescriptions.filter(p => p.patientId === patient.id) : [];

  return (
    <DashboardLayout navItems={navItems} title="My Prescriptions">
      <PageHeader title="My Prescriptions" description="View your medication prescriptions" />

      <div className="space-y-4">
        {myPrescriptions.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              No prescriptions found
            </CardContent>
          </Card>
        ) : (
          myPrescriptions.map(prescription => (
            <Card key={prescription.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Prescription #{prescription.id}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      By {prescription.doctorName} on {prescription.date}
                    </p>
                  </div>
                  <StatusBadge status={prescription.status} />
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium mb-2">Medications</h4>
                <div className="space-y-2">
                  {prescription.medications.map((med, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">{med.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {med.dosage} • {med.frequency} • {med.duration}
                        </p>
                      </div>
                      <span className="text-sm">Qty: {med.quantity}</span>
                    </div>
                  ))}
                </div>
                {prescription.notes && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm"><strong>Notes:</strong> {prescription.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </DashboardLayout>
  );
};

export default PatientPrescriptions;
