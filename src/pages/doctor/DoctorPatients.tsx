import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { doctorNavItems } from './DoctorDashboard';
import { useData } from '@/contexts/DataContext';
import { Patient } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Search, Edit, Eye, User, Heart, Thermometer, Activity } from 'lucide-react';

const DoctorPatients = () => {
  const { patients, updatePatient } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [viewMode, setViewMode] = useState<'view' | 'edit'>('view');
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const [vitals, setVitals] = useState({
    bloodPressure: '',
    temperature: '',
    pulse: '',
    weight: '',
    height: '',
  });
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.nationalId.includes(searchQuery) ||
      p.id.includes(searchQuery)
  );

  const openPatientProfile = (patient: Patient, mode: 'view' | 'edit') => {
    setSelectedPatient(patient);
    setViewMode(mode);
    setVitals({
      bloodPressure: patient.vitals?.bloodPressure || '',
      temperature: patient.vitals?.temperature || '',
      pulse: patient.vitals?.pulse || '',
      weight: patient.vitals?.weight || '',
      height: patient.vitals?.height || '',
    });
    setDiagnosis(patient.diagnosis || '');
    setNotes(patient.notes || '');
    setDialogOpen(true);
  };

  const handleSaveProfile = () => {
    if (!selectedPatient) return;
    
    if (!vitals.bloodPressure && !vitals.temperature && !vitals.pulse && !diagnosis) {
      toast.error('Please enter at least one vital sign or diagnosis');
      return;
    }

    updatePatient(selectedPatient.id, {
      vitals: { ...vitals, lastUpdated: new Date().toISOString() },
      diagnosis,
      notes,
    });

    toast.success('Patient profile updated successfully');
    setDialogOpen(false);
  };

  const columns = [
    { key: 'name', header: 'Patient Name' },
    { key: 'nationalId', header: 'National ID' },
    { key: 'phone', header: 'Phone' },
    { key: 'bloodType', header: 'Blood Type' },
    { key: 'status', header: 'Status', render: (p: Patient) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (p: Patient) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openPatientProfile(p, 'view')}>
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => openPatientProfile(p, 'edit')}>
            <Edit className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={doctorNavItems} title="Patients">
      <PageHeader title="Patient List" description="View and manage patient medical profiles" />

      <div className="mb-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <DataTable data={filteredPatients} columns={columns} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              {viewMode === 'view' ? 'Patient Profile' : 'Edit Patient Profile'}
            </DialogTitle>
          </DialogHeader>

          {selectedPatient && (
            <div className="space-y-6">
              {/* Basic Info */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Name:</span> {selectedPatient.name}</div>
                  <div><span className="text-muted-foreground">National ID:</span> {selectedPatient.nationalId}</div>
                  <div><span className="text-muted-foreground">Date of Birth:</span> {selectedPatient.dateOfBirth}</div>
                  <div><span className="text-muted-foreground">Gender:</span> {selectedPatient.gender}</div>
                  <div><span className="text-muted-foreground">Blood Type:</span> {selectedPatient.bloodType}</div>
                  <div><span className="text-muted-foreground">Phone:</span> {selectedPatient.phone}</div>
                  <div className="col-span-2"><span className="text-muted-foreground">Allergies:</span> {selectedPatient.allergies.join(', ') || 'None'}</div>
                  <div className="col-span-2"><span className="text-muted-foreground">Medical History:</span> {selectedPatient.medicalHistory.join(', ') || 'None'}</div>
                </CardContent>
              </Card>

              {/* Vitals */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Heart className="h-4 w-4 text-destructive" />
                    Vitals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {viewMode === 'view' ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="p-3 bg-muted rounded-lg text-center">
                        <Activity className="h-5 w-5 mx-auto mb-1 text-primary" />
                        <p className="text-xs text-muted-foreground">Blood Pressure</p>
                        <p className="font-semibold">{selectedPatient.vitals?.bloodPressure || 'N/A'}</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg text-center">
                        <Thermometer className="h-5 w-5 mx-auto mb-1 text-warning" />
                        <p className="text-xs text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{selectedPatient.vitals?.temperature || 'N/A'}</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg text-center">
                        <Heart className="h-5 w-5 mx-auto mb-1 text-destructive" />
                        <p className="text-xs text-muted-foreground">Pulse</p>
                        <p className="font-semibold">{selectedPatient.vitals?.pulse || 'N/A'}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <Label>Blood Pressure</Label>
                        <Input
                          placeholder="e.g., 120/80"
                          value={vitals.bloodPressure}
                          onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Temperature (°C)</Label>
                        <Input
                          placeholder="e.g., 37.5"
                          value={vitals.temperature}
                          onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Pulse (bpm)</Label>
                        <Input
                          placeholder="e.g., 72"
                          value={vitals.pulse}
                          onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Weight (kg)</Label>
                        <Input
                          placeholder="e.g., 70"
                          value={vitals.weight}
                          onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Height (cm)</Label>
                        <Input
                          placeholder="e.g., 175"
                          value={vitals.height}
                          onChange={(e) => setVitals({ ...vitals, height: e.target.value })}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Diagnosis & Notes */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Diagnosis & Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {viewMode === 'view' ? (
                    <>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Diagnosis</p>
                        <p className="text-sm">{selectedPatient.diagnosis || 'No diagnosis recorded'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Notes</p>
                        <p className="text-sm">{selectedPatient.notes || 'No notes'}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <Label>Diagnosis</Label>
                        <Textarea
                          placeholder="Enter diagnosis..."
                          value={diagnosis}
                          onChange={(e) => setDiagnosis(e.target.value)}
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label>Notes</Label>
                        <Textarea
                          placeholder="Additional notes..."
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          rows={3}
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {viewMode === 'edit' && (
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSaveProfile}>Save Changes</Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default DoctorPatients;
