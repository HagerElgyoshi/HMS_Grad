import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { doctorNavItems } from './DoctorDashboard';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Prescription, Medication } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Pill, Trash2, Eye } from 'lucide-react';

const DoctorPrescriptions = () => {
  const { user } = useAuth();
  const { patients, prescriptions, addPrescription, medicines, addNotification, getUsersByRole } = useData();
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [medications, setMedications] = useState<Medication[]>([]);
  const [notes, setNotes] = useState('');
  
  const [newMed, setNewMed] = useState({
    name: '',
    dosage: '',
    frequency: '',
    duration: '',
    quantity: 1,
  });

  const doctorPrescriptions = user ? prescriptions.filter(p => p.doctorId === user.id) : [];
  const pharmacists = getUsersByRole('pharmacist');

  const addMedication = () => {
    if (!newMed.name || !newMed.dosage || !newMed.frequency || !newMed.duration) {
      toast.error('Please fill all medication fields');
      return;
    }
    
    setMedications([...medications, { ...newMed, id: String(Date.now()) }]);
    setNewMed({ name: '', dosage: '', frequency: '', duration: '', quantity: 1 });
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(m => m.id !== id));
  };

  const handleCreatePrescription = () => {
    if (!selectedPatientId) {
      toast.error('Please select a patient');
      return;
    }
    
    if (medications.length === 0) {
      toast.error('Please add at least one medication');
      return;
    }

    const patient = patients.find(p => p.id === selectedPatientId);
    if (!patient || !user) return;

    const prescription = addPrescription({
      patientId: patient.id,
      patientName: patient.name,
      doctorId: user.id,
      doctorName: user.name,
      date: new Date().toISOString().split('T')[0],
      medications,
      status: 'pending',
      notes,
    });

    // Notify all pharmacists
    pharmacists.forEach(pharmacist => {
      addNotification({
        userId: pharmacist.id,
        title: 'New Prescription',
        message: `New prescription for ${patient.name} from ${user.name}`,
        type: 'info',
        read: false,
        role: 'pharmacist',
      });
    });

    toast.success('Prescription created and sent to pharmacy');
    setDialogOpen(false);
    setSelectedPatientId('');
    setMedications([]);
    setNotes('');
  };

  const viewPrescription = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setViewDialogOpen(true);
  };

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'date', header: 'Date' },
    { 
      key: 'medications', 
      header: 'Medications', 
      render: (p: Prescription) => `${p.medications.length} item(s)` 
    },
    { key: 'status', header: 'Status', render: (p: Prescription) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (p: Prescription) => (
        <Button variant="ghost" size="sm" onClick={() => viewPrescription(p)}>
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={doctorNavItems} title="Prescriptions">
      <PageHeader 
        title="Prescriptions" 
        description="Create and manage prescriptions"
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Prescription
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create Prescription</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                <div>
                  <Label>Select Patient</Label>
                  <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient..." />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name} - {p.nationalId}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Add Medication Form */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Pill className="h-4 w-4" />
                      Add Medication
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Medicine Name</Label>
                        <Select value={newMed.name} onValueChange={(v) => setNewMed({ ...newMed, name: v })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select medicine..." />
                          </SelectTrigger>
                          <SelectContent>
                            {medicines.map((m) => (
                              <SelectItem key={m.id} value={m.name}>
                                {m.name} ({m.stock} in stock)
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Dosage</Label>
                        <Input
                          placeholder="e.g., 500mg"
                          value={newMed.dosage}
                          onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Frequency</Label>
                        <Input
                          placeholder="e.g., Twice daily"
                          value={newMed.frequency}
                          onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Duration</Label>
                        <Input
                          placeholder="e.g., 7 days"
                          value={newMed.duration}
                          onChange={(e) => setNewMed({ ...newMed, duration: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Quantity</Label>
                        <Input
                          type="number"
                          min={1}
                          value={newMed.quantity}
                          onChange={(e) => setNewMed({ ...newMed, quantity: parseInt(e.target.value) || 1 })}
                        />
                      </div>
                    </div>
                    <Button type="button" variant="secondary" onClick={addMedication}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Medication
                    </Button>
                  </CardContent>
                </Card>

                {/* Medications List */}
                {medications.length > 0 && (
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Medications ({medications.length})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {medications.map((med) => (
                          <div key={med.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div>
                              <p className="font-medium">{med.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {med.dosage} • {med.frequency} • {med.duration} • Qty: {med.quantity}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => removeMedication(med.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div>
                  <Label>Notes</Label>
                  <Textarea
                    placeholder="Additional instructions..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleCreatePrescription}>Create & Send to Pharmacy</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <DataTable data={doctorPrescriptions} columns={columns} />

      {/* View Prescription Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Prescription Details</DialogTitle>
          </DialogHeader>
          {selectedPrescription && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Patient:</span> {selectedPrescription.patientName}</div>
                <div><span className="text-muted-foreground">Date:</span> {selectedPrescription.date}</div>
                <div className="col-span-2"><span className="text-muted-foreground">Status:</span> <StatusBadge status={selectedPrescription.status} /></div>
              </div>
              <div>
                <p className="font-medium mb-2">Medications:</p>
                <div className="space-y-2">
                  {selectedPrescription.medications.map((med) => (
                    <div key={med.id} className="p-3 bg-muted rounded-lg">
                      <p className="font-medium">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} • {med.frequency} • {med.duration} • Qty: {med.quantity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {selectedPrescription.notes && (
                <div>
                  <p className="font-medium mb-1">Notes:</p>
                  <p className="text-sm text-muted-foreground">{selectedPrescription.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default DoctorPrescriptions;
