import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useData } from '@/contexts/DataContext';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, UserPlus, Search, Calendar, LogOut, User } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/receptionist', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Register Patient', path: '/receptionist/register', icon: <UserPlus className="h-5 w-5" /> },
  { label: 'Search Patient', path: '/receptionist/search', icon: <Search className="h-5 w-5" /> },
  { label: 'Appointments', path: '/receptionist/appointments', icon: <Calendar className="h-5 w-5" /> },
  { label: 'Check Out', path: '/receptionist/checkout', icon: <LogOut className="h-5 w-5" /> },
  { label: 'Profile', path: '/receptionist/profile', icon: <User className="h-5 w-5" /> },
];

const PatientRegistration = () => {
  const navigate = useNavigate();
  const { addPatient, addUser } = useData();
  const [noInsurance, setNoInsurance] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    nationalId: '',
    dateOfBirth: '',
    gender: '' as 'male' | 'female',
    bloodType: '',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    insuranceProvider: '',
    insuranceNumber: '',
    allergies: '',
    medicalHistory: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create user account first
    const newUser = addUser({
      username: formData.nationalId,
      nationalId: formData.nationalId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      role: 'patient',
      status: 'active',
    });

    // Create patient record
    addPatient({
      userId: newUser.id,
      name: formData.name,
      nationalId: formData.nationalId,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      bloodType: formData.bloodType,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      emergencyContact: formData.emergencyContact,
      insuranceProvider: noInsurance ? undefined : formData.insuranceProvider,
      insuranceNumber: noInsurance ? undefined : formData.insuranceNumber,
      allergies: formData.allergies.split(',').map(a => a.trim()).filter(Boolean),
      medicalHistory: formData.medicalHistory.split(',').map(m => m.trim()).filter(Boolean),
      status: 'active',
    });

    toast.success('Patient registered successfully!');
    navigate('/receptionist/search');
  };

  return (
    <DashboardLayout navItems={navItems} title="Patient Registration">
      <PageHeader title="Register New Patient" description="Create a new patient record and account" />
      
      <form onSubmit={handleSubmit} className="max-w-4xl">
        <div className="grid gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Full Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>National ID *</Label>
                <Input
                  value={formData.nationalId}
                  onChange={(e) => setFormData({ ...formData, nationalId: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Date of Birth *</Label>
                <Input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Gender *</Label>
                <Select onValueChange={(v) => setFormData({ ...formData, gender: v as 'male' | 'female' })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Blood Type</Label>
                <Select onValueChange={(v) => setFormData({ ...formData, bloodType: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood type" />
                  </SelectTrigger>
                  <SelectContent>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Phone *</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Address</Label>
                <Textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div>
                <Label>Emergency Contact</Label>
                <Input
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Insurance Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Insurance Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="noInsurance"
                  checked={noInsurance}
                  onCheckedChange={(checked) => setNoInsurance(checked as boolean)}
                />
                <label htmlFor="noInsurance" className="text-sm">No Insurance</label>
              </div>
              {!noInsurance && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Insurance Provider</Label>
                    <Input
                      value={formData.insuranceProvider}
                      onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Insurance Number</Label>
                    <Input
                      value={formData.insuranceNumber}
                      onChange={(e) => setFormData({ ...formData, insuranceNumber: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Medical Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Medical Information</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Allergies (comma separated)</Label>
                <Textarea
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  placeholder="e.g., Penicillin, Peanuts"
                />
              </div>
              <div>
                <Label>Medical History (comma separated)</Label>
                <Textarea
                  value={formData.medicalHistory}
                  onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                  placeholder="e.g., Diabetes, Hypertension"
                />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg">
            <UserPlus className="h-4 w-4 mr-2" />
            Register Patient
          </Button>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default PatientRegistration;
