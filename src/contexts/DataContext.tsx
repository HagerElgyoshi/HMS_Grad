import React, { createContext, useContext, useState, useCallback } from 'react';
import { 
  Patient, Appointment, Prescription, Medicine, Invoice, 
  TestRequest, Notification, MedicalReport, AdmissionRequest, User,
  MedicationAdministration, MedicineCategory, PharmacyCharge, LabCharge, Payment
} from '@/types';
import { 
  mockPatients, mockAppointments, mockPrescriptions, mockMedicines, 
  mockInvoices, mockTestRequests, mockNotifications, mockMedicalReports,
  mockAdmissionRequests, mockUsers
} from '@/data/mockData';

interface DataContextType {
  // Patients
  patients: Patient[];
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt'>) => Patient;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  getPatientById: (id: string) => Patient | undefined;
  getPatientByUserId: (userId: string) => Patient | undefined;

  // Users
  users: User[];
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => User;
  getUsersByRole: (role: string) => User[];

  // Appointments
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  getAppointmentsByPatientId: (patientId: string) => Appointment[];
  getAppointmentsByDoctorId: (doctorId: string) => Appointment[];

  // Prescriptions
  prescriptions: Prescription[];
  addPrescription: (prescription: Omit<Prescription, 'id'>) => Prescription;
  updatePrescription: (id: string, updates: Partial<Prescription>) => void;
  getPrescriptionsByPatientId: (patientId: string) => Prescription[];
  getPrescriptionsByDoctorId: (doctorId: string) => Prescription[];

  // Medicines
  medicines: Medicine[];
  updateMedicine: (id: string, updates: Partial<Medicine>) => void;
  addMedicine: (medicine: Omit<Medicine, 'id'>) => void;
  deleteMedicine: (id: string) => void;

  // Medicine Categories
  medicineCategories: MedicineCategory[];
  addMedicineCategory: (category: Omit<MedicineCategory, 'id'>) => void;
  deleteMedicineCategory: (id: string) => void;

  // Invoices
  invoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, 'id'>) => Invoice;
  updateInvoice: (id: string, updates: Partial<Invoice>) => void;
  getInvoicesByPatientId: (patientId: string) => Invoice[];

  // Payments
  payments: Payment[];
  addPayment: (payment: Omit<Payment, 'id'>) => void;
  getPaymentsByPatientId: (patientId: string) => Payment[];

  // Test Requests
  testRequests: TestRequest[];
  addTestRequest: (request: Omit<TestRequest, 'id'>) => TestRequest;
  updateTestRequest: (id: string, updates: Partial<TestRequest>) => void;
  getTestRequestsByDoctorId: (doctorId: string) => TestRequest[];

  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  getNotificationsByUserId: (userId: string) => Notification[];
  getNotificationsByRole: (role: string) => Notification[];

  // Medical Reports
  medicalReports: MedicalReport[];
  addMedicalReport: (report: Omit<MedicalReport, 'id'>) => void;
  getMedicalReportsByPatientId: (patientId: string) => MedicalReport[];

  // Admission Requests
  admissionRequests: AdmissionRequest[];
  addAdmissionRequest: (request: Omit<AdmissionRequest, 'id'>) => void;
  updateAdmissionRequest: (id: string, updates: Partial<AdmissionRequest>) => void;

  // Medication Administrations (for nurses)
  medicationAdministrations: MedicationAdministration[];
  addMedicationAdministration: (admin: Omit<MedicationAdministration, 'id'>) => void;

  // Pharmacy Charges
  pharmacyCharges: PharmacyCharge[];
  addPharmacyCharge: (charge: Omit<PharmacyCharge, 'id'>) => void;
  updatePharmacyCharge: (id: string, updates: Partial<PharmacyCharge>) => void;

  // Lab Charges
  labCharges: LabCharge[];
  addLabCharge: (charge: Omit<LabCharge, 'id'>) => void;
  updateLabCharge: (id: string, updates: Partial<LabCharge>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const initialCategories: MedicineCategory[] = [
  { id: '1', name: 'Cardiovascular', description: 'Heart and blood vessel medications' },
  { id: '2', name: 'Diabetes', description: 'Blood sugar control medications' },
  { id: '3', name: 'Respiratory', description: 'Lung and breathing medications' },
  { id: '4', name: 'Antibiotics', description: 'Infection fighting medications' },
  { id: '5', name: 'Pain Relief', description: 'Pain management medications' },
  { id: '6', name: 'Gastrointestinal', description: 'Digestive system medications' },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [medicines, setMedicines] = useState<Medicine[]>(mockMedicines);
  const [medicineCategories, setMedicineCategories] = useState<MedicineCategory[]>(initialCategories);
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [testRequests, setTestRequests] = useState<TestRequest[]>(mockTestRequests);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [medicalReports, setMedicalReports] = useState<MedicalReport[]>(mockMedicalReports);
  const [admissionRequests, setAdmissionRequests] = useState<AdmissionRequest[]>(mockAdmissionRequests);
  const [medicationAdministrations, setMedicationAdministrations] = useState<MedicationAdministration[]>([]);
  const [pharmacyCharges, setPharmacyCharges] = useState<PharmacyCharge[]>([]);
  const [labCharges, setLabCharges] = useState<LabCharge[]>([]);

  // Patients
  const addPatient = useCallback((patient: Omit<Patient, 'id' | 'createdAt'>) => {
    const newPatient: Patient = {
      ...patient,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setPatients(prev => [...prev, newPatient]);
    return newPatient;
  }, []);

  const updatePatient = useCallback((id: string, updates: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const getPatientById = useCallback((id: string) => patients.find(p => p.id === id), [patients]);
  const getPatientByUserId = useCallback((userId: string) => patients.find(p => p.userId === userId), [patients]);

  // Users
  const addUser = useCallback((user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: String(Date.now()),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  }, []);

  const getUsersByRole = useCallback((role: string) => users.filter(u => u.role === role), [users]);

  // Appointments
  const addAppointment = useCallback((appointment: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = { ...appointment, id: String(Date.now()) };
    setAppointments(prev => [...prev, newAppointment]);
  }, []);

  const updateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const getAppointmentsByPatientId = useCallback((patientId: string) => 
    appointments.filter(a => a.patientId === patientId), [appointments]);
  const getAppointmentsByDoctorId = useCallback((doctorId: string) => 
    appointments.filter(a => a.doctorId === doctorId), [appointments]);

  // Prescriptions
  const addPrescription = useCallback((prescription: Omit<Prescription, 'id'>) => {
    const newPrescription: Prescription = { ...prescription, id: String(Date.now()) };
    setPrescriptions(prev => [...prev, newPrescription]);
    return newPrescription;
  }, []);

  const updatePrescription = useCallback((id: string, updates: Partial<Prescription>) => {
    setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const getPrescriptionsByPatientId = useCallback((patientId: string) => 
    prescriptions.filter(p => p.patientId === patientId), [prescriptions]);
  const getPrescriptionsByDoctorId = useCallback((doctorId: string) => 
    prescriptions.filter(p => p.doctorId === doctorId), [prescriptions]);

  // Medicines
  const updateMedicine = useCallback((id: string, updates: Partial<Medicine>) => {
    setMedicines(prev => prev.map(m => {
      if (m.id === id) {
        const updated = { ...m, ...updates };
        // Auto-update status based on stock
        if (updates.stock !== undefined) {
          if (updates.stock <= 0) updated.status = 'out-of-stock';
          else if (updates.stock <= updated.minStock) updated.status = 'low-stock';
          else updated.status = 'in-stock';
        }
        return updated;
      }
      return m;
    }));
  }, []);

  const addMedicine = useCallback((medicine: Omit<Medicine, 'id'>) => {
    const newMedicine: Medicine = { ...medicine, id: String(Date.now()) };
    setMedicines(prev => [...prev, newMedicine]);
  }, []);

  const deleteMedicine = useCallback((id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  }, []);

  // Medicine Categories
  const addMedicineCategory = useCallback((category: Omit<MedicineCategory, 'id'>) => {
    const newCategory: MedicineCategory = { ...category, id: String(Date.now()) };
    setMedicineCategories(prev => [...prev, newCategory]);
  }, []);

  const deleteMedicineCategory = useCallback((id: string) => {
    setMedicineCategories(prev => prev.filter(c => c.id !== id));
  }, []);

  // Invoices
  const addInvoice = useCallback((invoice: Omit<Invoice, 'id'>) => {
    const newInvoice: Invoice = { ...invoice, id: String(Date.now()) };
    setInvoices(prev => [...prev, newInvoice]);
    return newInvoice;
  }, []);

  const updateInvoice = useCallback((id: string, updates: Partial<Invoice>) => {
    setInvoices(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
  }, []);

  const getInvoicesByPatientId = useCallback((patientId: string) => 
    invoices.filter(i => i.patientId === patientId), [invoices]);

  // Payments
  const addPayment = useCallback((payment: Omit<Payment, 'id'>) => {
    const newPayment: Payment = { ...payment, id: String(Date.now()) };
    setPayments(prev => [...prev, newPayment]);
  }, []);

  const getPaymentsByPatientId = useCallback((patientId: string) => 
    payments.filter(p => p.patientId === patientId), [payments]);

  // Test Requests
  const addTestRequest = useCallback((request: Omit<TestRequest, 'id'>) => {
    const newRequest: TestRequest = { ...request, id: String(Date.now()) };
    setTestRequests(prev => [...prev, newRequest]);
    return newRequest;
  }, []);

  const updateTestRequest = useCallback((id: string, updates: Partial<TestRequest>) => {
    setTestRequests(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  const getTestRequestsByDoctorId = useCallback((doctorId: string) => 
    testRequests.filter(r => r.doctorId === doctorId), [testRequests]);

  // Notifications
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const getNotificationsByUserId = useCallback((userId: string) => 
    notifications.filter(n => n.userId === userId), [notifications]);

  const getNotificationsByRole = useCallback((role: string) => 
    notifications.filter(n => n.role === role), [notifications]);

  // Medical Reports
  const addMedicalReport = useCallback((report: Omit<MedicalReport, 'id'>) => {
    const newReport: MedicalReport = { ...report, id: String(Date.now()) };
    setMedicalReports(prev => [...prev, newReport]);
  }, []);

  const getMedicalReportsByPatientId = useCallback((patientId: string) => 
    medicalReports.filter(r => r.patientId === patientId), [medicalReports]);

  // Admission Requests
  const addAdmissionRequest = useCallback((request: Omit<AdmissionRequest, 'id'>) => {
    const newRequest: AdmissionRequest = { ...request, id: String(Date.now()) };
    setAdmissionRequests(prev => [...prev, newRequest]);
  }, []);

  const updateAdmissionRequest = useCallback((id: string, updates: Partial<AdmissionRequest>) => {
    setAdmissionRequests(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  // Medication Administrations
  const addMedicationAdministration = useCallback((admin: Omit<MedicationAdministration, 'id'>) => {
    const newAdmin: MedicationAdministration = { ...admin, id: String(Date.now()) };
    setMedicationAdministrations(prev => [...prev, newAdmin]);
  }, []);

  // Pharmacy Charges
  const addPharmacyCharge = useCallback((charge: Omit<PharmacyCharge, 'id'>) => {
    const newCharge: PharmacyCharge = { ...charge, id: String(Date.now()) };
    setPharmacyCharges(prev => [...prev, newCharge]);
  }, []);

  const updatePharmacyCharge = useCallback((id: string, updates: Partial<PharmacyCharge>) => {
    setPharmacyCharges(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  // Lab Charges
  const addLabCharge = useCallback((charge: Omit<LabCharge, 'id'>) => {
    const newCharge: LabCharge = { ...charge, id: String(Date.now()) };
    setLabCharges(prev => [...prev, newCharge]);
  }, []);

  const updateLabCharge = useCallback((id: string, updates: Partial<LabCharge>) => {
    setLabCharges(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  return (
    <DataContext.Provider value={{
      patients, addPatient, updatePatient, getPatientById, getPatientByUserId,
      users, addUser, getUsersByRole,
      appointments, addAppointment, updateAppointment, getAppointmentsByPatientId, getAppointmentsByDoctorId,
      prescriptions, addPrescription, updatePrescription, getPrescriptionsByPatientId, getPrescriptionsByDoctorId,
      medicines, updateMedicine, addMedicine, deleteMedicine,
      medicineCategories, addMedicineCategory, deleteMedicineCategory,
      invoices, addInvoice, updateInvoice, getInvoicesByPatientId,
      payments, addPayment, getPaymentsByPatientId,
      testRequests, addTestRequest, updateTestRequest, getTestRequestsByDoctorId,
      notifications, addNotification, markNotificationRead, getNotificationsByUserId, getNotificationsByRole,
      medicalReports, addMedicalReport, getMedicalReportsByPatientId,
      admissionRequests, addAdmissionRequest, updateAdmissionRequest,
      medicationAdministrations, addMedicationAdministration,
      pharmacyCharges, addPharmacyCharge, updatePharmacyCharge,
      labCharges, addLabCharge, updateLabCharge,
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
