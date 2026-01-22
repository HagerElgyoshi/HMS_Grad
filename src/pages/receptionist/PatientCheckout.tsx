import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useData } from '@/contexts/DataContext';
import { toast } from 'sonner';
import { LayoutDashboard, UserPlus, Search, Calendar, LogOut, User, CheckCircle, XCircle } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/receptionist', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Register Patient', path: '/receptionist/register', icon: <UserPlus className="h-5 w-5" /> },
  { label: 'Search Patient', path: '/receptionist/search', icon: <Search className="h-5 w-5" /> },
  { label: 'Appointments', path: '/receptionist/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Check Out', path: '/receptionist/checkout', icon: <LogOut className="h-5 w-5" /> },
  { label: 'Profile', path: '/receptionist/profile', icon: <User className="h-5 w-5" /> },
];

const PatientCheckout = () => {
  const { patients, invoices, updatePatient } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const admittedPatients = patients.filter(p => p.status === 'admitted');

  const handleSearch = () => {
    const found = admittedPatients.find(
      p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.nationalId.includes(searchQuery)
    );
    if (found) {
      setSelectedPatient(found.id);
    } else {
      toast.error('Patient not found or not admitted');
    }
  };

  const patient = patients.find(p => p.id === selectedPatient);
  const patientInvoices = patient ? invoices.filter(i => i.patientId === patient.id) : [];
  const pendingInvoices = patientInvoices.filter(i => i.status !== 'paid');
  const totalPending = pendingInvoices.reduce((sum, i) => sum + (i.totalAmount - i.paidAmount), 0);
  const canCheckout = totalPending === 0;

  const handleCheckout = () => {
    if (patient && canCheckout) {
      updatePatient(patient.id, { status: 'discharged' });
      toast.success(`${patient.name} has been checked out successfully`);
      setSelectedPatient(null);
      setSearchQuery('');
    } else {
      toast.error('Cannot checkout - pending payments exist');
    }
  };

  return (
    <DashboardLayout navItems={navItems} title="Patient Checkout">
      <PageHeader title="Patient Checkout" description="Verify payments and discharge patients" />

      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Search Admitted Patient</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="Enter patient name or National ID"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleSearch}>
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">Currently Admitted Patients:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {admittedPatients.map(p => (
                  <Button
                    key={p.id}
                    variant={selectedPatient === p.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedPatient(p.id)}
                  >
                    {p.name}
                  </Button>
                ))}
                {admittedPatients.length === 0 && (
                  <p className="text-sm text-muted-foreground">No admitted patients</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {patient && (
          <Card>
            <CardHeader>
              <CardTitle>Checkout: {patient.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">National ID</p>
                  <p className="font-medium">{patient.nationalId}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <StatusBadge status={patient.status} />
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">Payment Status</h4>
                {patientInvoices.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No invoices found</p>
                ) : (
                  <div className="space-y-2">
                    {patientInvoices.map(inv => (
                      <div key={inv.id} className="flex justify-between items-center p-2 bg-muted rounded">
                        <span>Invoice #{inv.id} - {inv.date}</span>
                        <div className="flex items-center gap-2">
                          <span>${inv.totalAmount.toFixed(2)}</span>
                          <StatusBadge status={inv.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium">Pending Amount:</span>
                  <span className={`text-lg font-bold ${totalPending > 0 ? 'text-destructive' : 'text-success'}`}>
                    ${totalPending.toFixed(2)}
                  </span>
                </div>

                {canCheckout ? (
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg mb-4">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-success">All payments cleared - Ready for checkout</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg mb-4">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <span className="text-destructive">Pending payments must be cleared before checkout</span>
                  </div>
                )}

                <Button 
                  className="w-full" 
                  disabled={!canCheckout}
                  onClick={handleCheckout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Complete Checkout
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default PatientCheckout;
