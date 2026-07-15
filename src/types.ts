export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type Zone = 
  | 'Avadi' 
  | 'Villivakkam' 
  | 'Anna Nagar' 
  | 'Guindy' 
  | 'Velachery' 
  | 'Tambaram' 
  | 'T. Nagar' 
  | 'Mylapore' 
  | 'Adyar';

export type UrgencyLevel = 'Critical' | 'Urgent' | 'Normal';

export interface Donor {
  id: string;
  name: string;
  phone: string;
  bloodGroup: BloodGroup;
  zone: Zone;
  lastDonationDate: string | null; // YYYY-MM-DD
  email: string;
  age: number;
  weight: number;
  hasTattoo: boolean;
  hadFever: boolean;
  isVerified: boolean;
  totalDonations: number;
  badges: string[]; // e.g., 'First Donation', 'Life Saver', '5 Donations'
  status: 'Available' | 'Recent Donor' | 'Ineligible';
}

export interface BloodBank {
  id: string;
  name: string;
  zone: Zone;
  phone: string;
  address: string;
  stocks: Record<BloodGroup, number>;
}

export interface EmergencyRequest {
  id: string;
  hospitalName: string;
  contactPhone: string;
  bloodGroup: BloodGroup;
  zone: Zone;
  urgency: UrgencyLevel;
  unitsRequired: number;
  requestedAt: string;
  status: 'Active' | 'Fulfilled' | 'Cancelled';
  responsesCount: number;
  notifiedDonorsCount: number;
}

export interface BloodCamp {
  id: string;
  title: string;
  organizer: string;
  date: string;
  location: string;
  zone: Zone;
  time: string;
  registeredCount: number;
  hasJoined?: boolean;
}
