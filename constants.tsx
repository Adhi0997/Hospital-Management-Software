
import { Patient, Appointment, Doctor, InventoryItem } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  { id: 'PAT-001', name: 'John Doe', age: 45, gender: 'Male', bloodGroup: 'O+', contact: '555-0101', email: 'john.doe@example.com', lastVisit: '2023-10-15', status: 'Recovered' },
  { id: 'PAT-002', name: 'Jane Smith', age: 32, gender: 'Female', bloodGroup: 'A-', contact: '555-0102', email: 'jane.smith@example.com', lastVisit: '2023-11-02', status: 'Inpatient' },
  { id: 'PAT-003', name: 'Robert Wilson', age: 58, gender: 'Male', bloodGroup: 'B+', contact: '555-0103', email: 'robert.w@example.com', lastVisit: '2023-11-10', status: 'Outpatient' },
];

export const INITIAL_DOCTORS: Doctor[] = [
  { id: 'DOC-001', name: 'Dr. Sarah Connor', specialty: 'Cardiology', availability: 'Mon-Fri', image: 'https://i.pravatar.cc/150?u=doc1' },
  { id: 'DOC-002', name: 'Dr. Gregory House', specialty: 'Diagnostics', availability: 'Mon, Wed, Fri', image: 'https://i.pravatar.cc/150?u=doc2' },
  { id: 'DOC-003', name: 'Dr. Meredith Grey', specialty: 'General Surgery', availability: 'Tue-Sat', image: 'https://i.pravatar.cc/150?u=doc3' },
  { id: 'DOC-004', name: 'Dr. Shaun Murphy', specialty: 'Surgery', availability: 'Sun-Thu', image: 'https://i.pravatar.cc/150?u=doc4' },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'APP-001', patientId: 'PAT-001', patientName: 'John Doe', doctorId: 'DOC-001', doctorName: 'Dr. Sarah Connor', date: '2024-05-20', time: '10:00 AM', type: 'Consultation', status: 'Confirmed' },
  { id: 'APP-002', patientId: 'PAT-002', patientName: 'Jane Smith', doctorId: 'DOC-002', doctorName: 'Dr. Gregory House', date: '2024-05-21', time: '02:30 PM', type: 'Checkup', status: 'Pending' },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', name: 'Paracetamol', category: 'Medicine', stock: 50, unit: 'Tablets', expiryDate: '2025-12-01' },
  { id: 'INV-002', name: 'Surgical Gloves', category: 'Consumables', stock: 1200, unit: 'Pairs' },
  { id: 'INV-003', name: 'MRI Scanner', category: 'Equipment', stock: 2, unit: 'Units' },
  { id: 'INV-004', name: 'Amoxicillin', category: 'Medicine', stock: 15, unit: 'Capsules', expiryDate: '2024-10-15' },
];

// Simple persistence layer
export const getStorageData = <T,>(key: string, initialData: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(initialData));
    return initialData;
  }
  return JSON.parse(stored);
};

export const saveStorageData = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};
