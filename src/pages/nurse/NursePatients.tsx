import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { Patient } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LayoutDashboard, Users, Pill, User, Search, Heart, Thermometer, Activity } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/nurse', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Patients', path: '/nurse/patients', icon: <Users className="h-5 w-5" /> },
  { label: 'Medications', path: '/nurse/medications', icon: <Pill className="h-5 w-5" /> },
  { label: 'Profile', path: '/nurse/profile', icon: <User className="h-5 w-5" /> },
];

const NursePatients = () => {
  const { patients } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  // Filter to show only admitted patients (assigned to nurse)
  const assignedPatients = patients.filter(p => p.status === 'admitted');
  
  const filteredPatients = assignedPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.nationalId.includes(searchQuery)
  );

  const columns = [
    { key: 'name', header: 'Patient Name' },
    { key: 'nationalId', header: 'National ID' },
    { key: 'bloodType', header: 'Blood Type' },
    { key: 'status', header: 'Status', render: (p: Patient) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (patient: Patient) => (
        <button
          onClick={() => setSelectedPatient(patient)}
          className="text-primary hover:underline text-sm font-medium"
        >
          View Details
        </button>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={navItems} title="Assigned Patients">
      <PageHeader
        title="Assigned Patients"
        description="View medical information for patients under your care"
      />

      <div className="mb-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {filteredPatients.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No admitted patients found.
          </CardContent>
        </Card>
      ) : (
        <DataTable data={filteredPatients} columns={columns} />
      )}

      {/* Patient Details Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Patient Medical Information</DialogTitle>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{selectedPatient.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="font-medium">{selectedPatient.dateOfBirth}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Blood Type</p>
                  <p className="font-medium">{selectedPatient.bloodType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Gender</p>
                  <p className="font-medium capitalize">{selectedPatient.gender}</p>
                </div>
              </div>

              {/* Vitals */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Vitals</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedPatient.vitals ? (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-destructive" />
                        <div>
                          <p className="text-xs text-muted-foreground">Blood Pressure</p>
                          <p className="font-medium">{selectedPatient.vitals.bloodPressure || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-orange-500" />
                        <div>
                          <p className="text-xs text-muted-foreground">Temperature</p>
                          <p className="font-medium">{selectedPatient.vitals.temperature || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Pulse</p>
                          <p className="font-medium">{selectedPatient.vitals.pulse || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">No vitals recorded</p>
                  )}
                </CardContent>
              </Card>

              {/* Allergies */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Allergies</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedPatient.allergies.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedPatient.allergies.map((allergy, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-destructive/10 text-destructive text-sm rounded-full"
                        >
                          {allergy}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">No known allergies</p>
                  )}
                </CardContent>
              </Card>

              {/* Medical History */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Medical History</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedPatient.medicalHistory.length > 0 ? (
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {selectedPatient.medicalHistory.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">No medical history recorded</p>
                  )}
                </CardContent>
              </Card>

              {/* Diagnosis & Notes */}
              {(selectedPatient.diagnosis || selectedPatient.notes) && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Current Diagnosis & Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {selectedPatient.diagnosis && (
                      <div>
                        <p className="text-xs text-muted-foreground">Diagnosis</p>
                        <p className="text-sm">{selectedPatient.diagnosis}</p>
                      </div>
                    )}
                    {selectedPatient.notes && (
                      <div>
                        <p className="text-xs text-muted-foreground">Notes</p>
                        <p className="text-sm">{selectedPatient.notes}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default NursePatients;
