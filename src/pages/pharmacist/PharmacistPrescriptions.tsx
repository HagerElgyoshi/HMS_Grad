import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { Prescription } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Pill, Package, FileText, User, Search, Eye } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/pharmacist', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Inventory', path: '/pharmacist/inventory', icon: <Package className="h-5 w-5" /> },
  { label: 'Prescriptions', path: '/pharmacist/prescriptions', icon: <FileText className="h-5 w-5" /> },
  { label: 'Dispense', path: '/pharmacist/dispense', icon: <Pill className="h-5 w-5" /> },
  { label: 'Profile', path: '/pharmacist/profile', icon: <User className="h-5 w-5" /> },
];

const PharmacistPrescriptions = () => {
  const { prescriptions } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const pendingPrescriptions = prescriptions.filter(p => p.status === 'pending');
  const dispensedPrescriptions = prescriptions.filter(p => p.status === 'dispensed');

  const filteredPending = pendingPrescriptions.filter(
    (p) =>
      p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.doctorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns = [
    { key: 'patientName', header: 'Patient' },
    { key: 'doctorName', header: 'Doctor' },
    { key: 'date', header: 'Date' },
    { 
      key: 'medications', 
      header: 'Items',
      render: (p: Prescription) => `${p.medications.length} medication(s)`
    },
    { key: 'status', header: 'Status', render: (p: Prescription) => <StatusBadge status={p.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (prescription: Prescription) => (
        <button
          onClick={() => setSelectedPrescription(prescription)}
          className="flex items-center gap-1 text-primary hover:underline text-sm"
        >
          <Eye className="h-4 w-4" />
          View
        </button>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={navItems} title="Prescriptions">
      <PageHeader
        title="Prescriptions"
        description="View prescriptions from doctors"
      />

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingPrescriptions.length})
          </TabsTrigger>
          <TabsTrigger value="dispensed">
            Dispensed ({dispensedPrescriptions.length})
          </TabsTrigger>
        </TabsList>

        <div className="mb-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient or doctor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <TabsContent value="pending">
          <Card>
            <CardContent className="pt-6">
              {filteredPending.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No pending prescriptions</p>
              ) : (
                <DataTable data={filteredPending} columns={columns} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="dispensed">
          <Card>
            <CardContent className="pt-6">
              {dispensedPrescriptions.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No dispensed prescriptions</p>
              ) : (
                <DataTable data={dispensedPrescriptions} columns={columns} />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Prescription Details Dialog */}
      <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Prescription Details</DialogTitle>
          </DialogHeader>
          {selectedPrescription && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground">Patient</p>
                  <p className="font-medium">{selectedPrescription.patientName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Doctor</p>
                  <p className="font-medium">{selectedPrescription.doctorName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedPrescription.date}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <StatusBadge status={selectedPrescription.status} />
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Medications</h4>
                <div className="space-y-2">
                  {selectedPrescription.medications.map((med, idx) => (
                    <div key={idx} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{med.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {med.dosage} • {med.frequency}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">Qty: {med.quantity}</p>
                          <p className="text-xs text-muted-foreground">{med.duration}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedPrescription.notes && (
                <div>
                  <h4 className="font-medium mb-1">Notes</h4>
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

export default PharmacistPrescriptions;
