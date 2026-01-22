import { User, Patient, Appointment, Prescription, Medicine, Department, Invoice, TestRequest, Bed, Ward, Notification, MedicalReport, AdmissionRequest } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    nationalId: '1234567890',
    name: 'Dr. Ahmed Hassan',
    email: 'admin@hospital.com',
    phone: '+1234567890',
    role: 'admin',
    department: 'Administration',
    status: 'active',
    createdAt: '2024-01-01',
  },
  {
    id: '2',
    username: 'doctor1',
    nationalId: '2345678901',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    phone: '+1234567891',
    role: 'doctor',
    department: 'Cardiology',
    specialty: 'Cardiologist',
    status: 'active',
    createdAt: '2024-01-05',
  },
  {
    id: '3',
    username: 'nurse1',
    nationalId: '3456789012',
    name: 'Emily Brown',
    email: 'emily.brown@hospital.com',
    phone: '+1234567892',
    role: 'nurse',
    department: 'Emergency',
    status: 'active',
    createdAt: '2024-01-10',
  },
  {
    id: '4',
    username: 'receptionist1',
    nationalId: '4567890123',
    name: 'Michael Wilson',
    email: 'michael.wilson@hospital.com',
    phone: '+1234567893',
    role: 'receptionist',
    department: 'Front Desk',
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: '5',
    username: 'pharmacist1',
    nationalId: '5678901234',
    name: 'Dr. Lisa Chen',
    email: 'lisa.chen@hospital.com',
    phone: '+1234567894',
    role: 'pharmacist',
    department: 'Pharmacy',
    status: 'active',
    createdAt: '2024-01-20',
  },
  {
    id: '6',
    username: 'accountant1',
    nationalId: '6789012345',
    name: 'Robert Taylor',
    email: 'robert.taylor@hospital.com',
    phone: '+1234567895',
    role: 'accountant',
    department: 'Finance',
    status: 'active',
    createdAt: '2024-01-25',
  },
  {
    id: '7',
    username: 'technician1',
    nationalId: '7890123456',
    name: 'David Martinez',
    email: 'david.martinez@hospital.com',
    phone: '+1234567896',
    role: 'technician',
    department: 'Laboratory',
    status: 'active',
    createdAt: '2024-02-01',
  },
  {
    id: '8',
    username: 'patient1',
    nationalId: '8901234567',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1234567897',
    role: 'patient',
    status: 'active',
    createdAt: '2024-02-05',
  },
];

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: '1',
    userId: '8',
    name: 'John Smith',
    nationalId: '8901234567',
    dateOfBirth: '1985-03-15',
    gender: 'male',
    bloodType: 'A+',
    phone: '+1234567897',
    email: 'john.smith@email.com',
    address: '123 Main St, City, Country',
    emergencyContact: '+1987654321',
    insuranceProvider: 'HealthCare Plus',
    insuranceNumber: 'HC123456',
    allergies: ['Penicillin'],
    medicalHistory: ['Hypertension', 'Diabetes Type 2'],
    status: 'active',
    createdAt: '2024-02-05',
  },
  {
    id: '2',
    userId: '',
    name: 'Jane Doe',
    nationalId: '9012345678',
    dateOfBirth: '1990-07-22',
    gender: 'female',
    bloodType: 'O-',
    phone: '+1234567898',
    email: 'jane.doe@email.com',
    address: '456 Oak Ave, City, Country',
    emergencyContact: '+1876543210',
    allergies: [],
    medicalHistory: ['Asthma'],
    status: 'admitted',
    createdAt: '2024-02-10',
  },
  {
    id: '3',
    userId: '',
    name: 'Alice Johnson',
    nationalId: '0123456789',
    dateOfBirth: '1978-11-30',
    gender: 'female',
    bloodType: 'B+',
    phone: '+1234567899',
    email: 'alice.johnson@email.com',
    address: '789 Pine Rd, City, Country',
    emergencyContact: '+1765432109',
    insuranceProvider: 'MediCare',
    insuranceNumber: 'MC789012',
    allergies: ['Sulfa', 'Ibuprofen'],
    medicalHistory: ['Heart Disease', 'Arthritis'],
    status: 'active',
    createdAt: '2024-02-15',
  },
];

// Mock Appointments
export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'John Smith',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    date: '2024-12-20',
    time: '09:00',
    type: 'consultation',
    status: 'confirmed',
    notes: 'Regular checkup',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Jane Doe',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    date: '2024-12-20',
    time: '10:30',
    type: 'follow-up',
    status: 'pending',
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Alice Johnson',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    date: '2024-12-21',
    time: '14:00',
    type: 'consultation',
    status: 'confirmed',
    notes: 'Referred from GP',
  },
];

// Mock Prescriptions
export const mockPrescriptions: Prescription[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'John Smith',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    date: '2024-12-15',
    medications: [
      { id: '1', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days', quantity: 30 },
      { id: '2', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: '30 days', quantity: 60 },
    ],
    status: 'pending',
    notes: 'Take with food',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Jane Doe',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    date: '2024-12-14',
    medications: [
      { id: '3', name: 'Albuterol', dosage: '90mcg', frequency: 'As needed', duration: '90 days', quantity: 1 },
    ],
    status: 'dispensed',
  },
];

// Mock Medicines
export const mockMedicines: Medicine[] = [
  { id: '1', name: 'Lisinopril 10mg', category: 'Cardiovascular', manufacturer: 'Pfizer', stock: 500, minStock: 100, price: 15.99, expiryDate: '2025-06-30', status: 'in-stock' },
  { id: '2', name: 'Metformin 500mg', category: 'Diabetes', manufacturer: 'Merck', stock: 350, minStock: 100, price: 12.50, expiryDate: '2025-08-15', status: 'in-stock' },
  { id: '3', name: 'Albuterol 90mcg', category: 'Respiratory', manufacturer: 'GSK', stock: 80, minStock: 50, price: 45.00, expiryDate: '2025-03-20', status: 'low-stock' },
  { id: '4', name: 'Amoxicillin 500mg', category: 'Antibiotics', manufacturer: 'Teva', stock: 200, minStock: 75, price: 8.99, expiryDate: '2024-12-31', status: 'in-stock' },
  { id: '5', name: 'Omeprazole 20mg', category: 'Gastrointestinal', manufacturer: 'AstraZeneca', stock: 25, minStock: 50, price: 22.00, expiryDate: '2025-01-15', status: 'low-stock' },
  { id: '6', name: 'Ibuprofen 400mg', category: 'Pain Relief', manufacturer: 'Advil', stock: 0, minStock: 100, price: 6.50, expiryDate: '2025-09-30', status: 'out-of-stock' },
];

// Mock Departments
export const mockDepartments: Department[] = [
  { id: '1', name: 'Cardiology', head: 'Dr. Sarah Johnson', staffCount: 15, description: 'Heart and cardiovascular care', status: 'active' },
  { id: '2', name: 'Emergency', head: 'Dr. James Wilson', staffCount: 25, description: '24/7 emergency services', status: 'active' },
  { id: '3', name: 'Pediatrics', head: 'Dr. Maria Garcia', staffCount: 12, description: 'Child healthcare', status: 'active' },
  { id: '4', name: 'Orthopedics', head: 'Dr. Michael Brown', staffCount: 10, description: 'Bone and joint care', status: 'active' },
  { id: '5', name: 'Neurology', head: 'Dr. Elizabeth Lee', staffCount: 8, description: 'Brain and nervous system', status: 'active' },
  { id: '6', name: 'Radiology', head: 'Dr. Robert Kim', staffCount: 6, description: 'Medical imaging', status: 'active' },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'John Smith',
    date: '2024-12-15',
    items: [
      { description: 'Consultation Fee', quantity: 1, unitPrice: 150, total: 150 },
      { description: 'ECG Test', quantity: 1, unitPrice: 75, total: 75 },
      { description: 'Blood Test', quantity: 1, unitPrice: 50, total: 50 },
    ],
    totalAmount: 275,
    paidAmount: 275,
    status: 'paid',
  },
  {
    id: '2',
    patientId: '2',
    patientName: 'Jane Doe',
    date: '2024-12-18',
    items: [
      { description: 'Emergency Room', quantity: 1, unitPrice: 500, total: 500 },
      { description: 'X-Ray', quantity: 2, unitPrice: 100, total: 200 },
      { description: 'Medications', quantity: 1, unitPrice: 85, total: 85 },
    ],
    totalAmount: 785,
    paidAmount: 400,
    status: 'partial',
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Alice Johnson',
    date: '2024-12-19',
    items: [
      { description: 'Follow-up Consultation', quantity: 1, unitPrice: 100, total: 100 },
    ],
    totalAmount: 100,
    paidAmount: 0,
    status: 'pending',
  },
];

// Mock Test Requests
export const mockTestRequests: TestRequest[] = [
  { id: '1', patientId: '1', patientName: 'John Smith', doctorId: '2', doctorName: 'Dr. Sarah Johnson', testType: 'Blood Panel', priority: 'normal', status: 'pending', requestDate: '2024-12-19' },
  { id: '2', patientId: '2', patientName: 'Jane Doe', doctorId: '2', doctorName: 'Dr. Sarah Johnson', testType: 'MRI Scan', priority: 'urgent', status: 'in-progress', requestDate: '2024-12-18' },
  { id: '3', patientId: '3', patientName: 'Alice Johnson', doctorId: '2', doctorName: 'Dr. Sarah Johnson', testType: 'CT Scan', priority: 'normal', status: 'completed', requestDate: '2024-12-15', completedDate: '2024-12-17', results: 'Normal findings' },
];

// Mock Wards
export const mockWards: Ward[] = [
  { id: '1', name: 'General Ward A', type: 'General', totalBeds: 20, availableBeds: 5, nurseInCharge: 'Emily Brown' },
  { id: '2', name: 'ICU', type: 'Intensive Care', totalBeds: 10, availableBeds: 2, nurseInCharge: 'Jennifer Adams' },
  { id: '3', name: 'Pediatric Ward', type: 'Pediatric', totalBeds: 15, availableBeds: 8, nurseInCharge: 'Susan Miller' },
  { id: '4', name: 'Maternity Ward', type: 'Maternity', totalBeds: 12, availableBeds: 4, nurseInCharge: 'Patricia Davis' },
];

// Mock Beds
export const mockBeds: Bed[] = [
  { id: '1', wardId: '1', wardName: 'General Ward A', bedNumber: 'GA-101', status: 'occupied', patientId: '2', patientName: 'Jane Doe' },
  { id: '2', wardId: '1', wardName: 'General Ward A', bedNumber: 'GA-102', status: 'available' },
  { id: '3', wardId: '1', wardName: 'General Ward A', bedNumber: 'GA-103', status: 'maintenance' },
  { id: '4', wardId: '2', wardName: 'ICU', bedNumber: 'ICU-01', status: 'available' },
  { id: '5', wardId: '2', wardName: 'ICU', bedNumber: 'ICU-02', status: 'occupied', patientId: '3', patientName: 'Alice Johnson' },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  { id: '1', userId: '8', title: 'Appointment Reminder', message: 'Your appointment with Dr. Sarah Johnson is tomorrow at 9:00 AM', type: 'info', read: false, createdAt: '2024-12-19T10:00:00' },
  { id: '2', userId: '8', title: 'Prescription Ready', message: 'Your prescription is ready for pickup at the pharmacy', type: 'success', read: false, createdAt: '2024-12-18T15:30:00' },
  { id: '3', userId: '8', title: 'Test Results Available', message: 'Your lab test results are now available', type: 'info', read: true, createdAt: '2024-12-17T09:00:00' },
];

// Mock Medical Reports
export const mockMedicalReports: MedicalReport[] = [
  { id: '1', patientId: '1', patientName: 'John Smith', doctorId: '2', doctorName: 'Dr. Sarah Johnson', type: 'diagnosis', date: '2024-12-15', findings: 'Patient presents with controlled hypertension. Blood pressure readings stable at 130/85.', recommendations: 'Continue current medication. Follow up in 3 months.' },
  { id: '2', patientId: '2', patientName: 'Jane Doe', doctorId: '2', doctorName: 'Dr. Sarah Johnson', type: 'lab', date: '2024-12-14', findings: 'Complete blood count within normal limits. Cholesterol slightly elevated.', recommendations: 'Dietary modifications recommended.' },
];

// Mock Admission Requests
export const mockAdmissionRequests: AdmissionRequest[] = [
  { id: '1', patientId: '1', patientName: 'John Smith', doctorId: '2', doctorName: 'Dr. Sarah Johnson', reason: 'Post-operative monitoring', priority: 'normal', requestDate: '2024-12-19', status: 'pending', wardPreference: 'General Ward A' },
  { id: '2', patientId: '3', patientName: 'Alice Johnson', doctorId: '2', doctorName: 'Dr. Sarah Johnson', reason: 'Cardiac monitoring', priority: 'urgent', requestDate: '2024-12-18', status: 'approved', wardPreference: 'ICU' },
];

// Login credentials mapping
export const loginCredentials: Record<string, { password: string; userId: string }> = {
  'admin': { password: 'admin123', userId: '1' },
  '1234567890': { password: 'admin123', userId: '1' },
  'doctor1': { password: 'doctor123', userId: '2' },
  '2345678901': { password: 'doctor123', userId: '2' },
  'nurse1': { password: 'nurse123', userId: '3' },
  '3456789012': { password: 'nurse123', userId: '3' },
  'receptionist1': { password: 'reception123', userId: '4' },
  '4567890123': { password: 'reception123', userId: '4' },
  'pharmacist1': { password: 'pharma123', userId: '5' },
  '5678901234': { password: 'pharma123', userId: '5' },
  'accountant1': { password: 'account123', userId: '6' },
  '6789012345': { password: 'account123', userId: '6' },
  'technician1': { password: 'tech123', userId: '7' },
  '7890123456': { password: 'tech123', userId: '7' },
  'patient1': { password: 'patient123', userId: '8' },
  '8901234567': { password: 'patient123', userId: '8' },
};
