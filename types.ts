
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  contact: string;
  email: string;
  lastVisit: string;
  diagnosis?: string;
  status: 'Inpatient' | 'Outpatient' | 'Recovered';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'Consultation' | 'Checkup' | 'Surgery' | 'Follow-up';
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability: string;
  image: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Medicine' | 'Equipment' | 'Consumables';
  stock: number;
  unit: string;
  expiryDate?: string;
}
