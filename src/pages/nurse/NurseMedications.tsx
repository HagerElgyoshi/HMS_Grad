import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Prescription, MedicationAdministration } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { LayoutDashboard, Users, Pill, User, Syringe, Clock, CheckCircle } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/nurse', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Patients', path: '/nurse/patients', icon: <Users className="h-5 w-5" /> },
  { label: 'Medications', path: '/nurse/medications', icon: <Pill className="h-5 w-5" /> },
  { label: 'Profile', path: '/nurse/profile', icon: <User className="h-5 w-5" /> },
];

const NurseMedications = () => {
  const { user } = useAuth();
  const { prescriptions, patients, medicationAdministrations, addMedicationAdministration, addNotification } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [formData, setFormData] = useState({
    medicationId: '',
    dosage: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    notes: '',
  });

  // Get admitted patients
  const admittedPatients = patients.filter(p => p.status === 'admitted');
  
  // Get prescriptions for admitted patients that haven't been fully administered
  const pendingPrescriptions = prescriptions.filter(p => 
    admittedPatients.some(patient => patient.id === p.patientId) &&
    p.status !== 'cancelled'
  );

  const handleAdminister = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setFormData({
      medicationId: '',
      dosage: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      notes: '',
    });
    setDialogOpen(true);
  };

  const isDuplicateEntry = (prescriptionId: string, medicationName: string, date: string, time: string) => {
    return medicationAdministrations.some(
      admin => 
        admin.prescriptionId === prescriptionId && 
        admin.medicationName === medicationName &&
        admin.administeredAt.includes(date) &&
        admin.administeredAt.includes(time)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedPrescription || !formData.medicationId || !formData.dosage || !formData.date || !formData.time) {
      toast.error('Please fill in all required fields');
      return;
    }

    const medication = selectedPrescription.medications.find(m => m.id === formData.medicationId);
    if (!medication) {
      toast.error('Invalid medication selected');
      return;
    }

    const administeredAt = `${formData.date}T${formData.time}:00`;
    
    // Check for duplicate entry
    if (isDuplicateEntry(selectedPrescription.id, medication.name, formData.date, formData.time)) {
      toast.error('This medication has already been administered at this time');
      return;
    }

    const administration: Omit<MedicationAdministration, 'id'> = {
      patientId: selectedPrescription.patientId,
      patientName: selectedPrescription.patientName,
      prescriptionId: selectedPrescription.id,
      medicationName: medication.name,
      dosage: formData.dosage,
      administeredAt,
      administeredBy: user?.name || 'Unknown Nurse',
      nurseId: user?.id || '',
      notes: formData.notes,
    };

    addMedicationAdministration(administration);

    // Notify Doctor
    addNotification({
      userId: selectedPrescription.doctorId,
      role: 'doctor',
      title: 'Medication Administered',
      message: `${medication.name} has been administered to ${selectedPrescription.patientName} by ${user?.name}`,
      type: 'info',
      read: false,
    });

    toast.success('Medication administered successfully');
    setDialogOpen(false);
    setSelectedPrescription(null);
  };

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Prescribing Doctor' },
    { key: 'date', header: 'Prescription Date' },
    { 
      key: 'medications', 
      header: 'Medications',
      render: (p: Prescription) => (
        <div className="space-y-1">
          {p.medications.map((med, idx) => (
            <div key={idx} className="text-sm">
              {med.name} ({med.dosage})
            </div>
          ))}
        </div>
      )
    },
    { key: 'status', header: 'Status', render: (p: Prescription) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (prescription: Prescription) => (
        <Button size="sm" onClick={() => handleAdminister(prescription)}>
          <Syringe className="h-4 w-4 mr-1" />
          Administer
        </Button>
      ),
    },
  ];

  // Recent administrations
  const recentAdministrations = [...medicationAdministrations]
    .sort((a, b) => new Date(b.administeredAt).getTime() - new Date(a.administeredAt).getTime())
    .slice(0, 10);

  return (
    <DashboardLayout navItems={navItems} title="Medication Administration">
      <PageHeader
        title="Medication Administration"
        description="Administer medications to patients and record dosages"
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pending Prescriptions</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingPrescriptions.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">No pending prescriptions</p>
              ) : (
                <DataTable data={pendingPrescriptions} columns={columns} />
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Administrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentAdministrations.length === 0 ? (
                <p className="text-muted-foreground text-sm">No recent administrations</p>
              ) : (
                <div className="space-y-3">
                  {recentAdministrations.map((admin) => (
                    <div key={admin.id} className="flex items-start gap-3 p-2 rounded-lg bg-muted/50">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{admin.medicationName}</p>
                        <p className="text-xs text-muted-foreground">{admin.patientName}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(admin.administeredAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Administration Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Administer Medication</DialogTitle>
          </DialogHeader>
          {selectedPrescription && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Patient</p>
                <p className="font-medium">{selectedPrescription.patientName}</p>
              </div>

              <div>
                <Label>Select Medication *</Label>
                <Select onValueChange={(value) => {
                  const med = selectedPrescription.medications.find(m => m.id === value);
                  setFormData({ 
                    ...formData, 
                    medicationId: value,
                    dosage: med?.dosage || ''
                  });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select medication" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedPrescription.medications.map((med) => (
                      <SelectItem key={med.id} value={med.id}>
                        {med.name} - {med.dosage} ({med.frequency})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Dosage Administered *</Label>
                <Input
                  value={formData.dosage}
                  onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                  placeholder="e.g., 10mg"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Date *</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Time *</Label>
                  <Input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Any observations or notes..."
                  rows={3}
                />
              </div>

              <Button type="submit" className="w-full">
                <Syringe className="h-4 w-4 mr-2" />
                Record Administration
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default NurseMedications;
