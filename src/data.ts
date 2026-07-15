import { Donor, BloodBank, BloodCamp, EmergencyRequest, BloodGroup, Zone } from './types';

// Anchor date for mock logic: 2026-07-14
export const CURRENT_DATE_STR = '2026-07-14';

export const CHENNAI_ZONES: Zone[] = [
  'Avadi',
  'Villivakkam',
  'Anna Nagar',
  'Guindy',
  'Velachery',
  'Tambaram',
  'T. Nagar',
  'Mylapore',
  'Adyar'
];

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Check donor availability based on 3 months duration rule
export function checkDonorStatus(lastDonationDate: string | null): 'Available' | 'Recent Donor' | 'Ineligible' {
  if (!lastDonationDate) return 'Available';
  
  const current = new Date(CURRENT_DATE_STR);
  const last = new Date(lastDonationDate);
  
  // Diff in months approx
  const diffTime = Math.abs(current.getTime() - last.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // 90 days threshold for 3 months
  if (diffDays < 90) {
    return 'Recent Donor';
  }
  return 'Available';
}

// Generate dynamic badges for donors
export function getDonorBadges(totalDonations: number): string[] {
  const badges: string[] = [];
  if (totalDonations >= 1) badges.push('🩸 First Donation');
  if (totalDonations >= 5) badges.push('🏅 5 Donations');
  if (totalDonations >= 10) badges.push('🏆 Life Saver');
  return badges;
}

export const INITIAL_DONORS: Donor[] = [
  {
    id: 'DON-001',
    name: 'Karthik Raja',
    phone: '9876543210',
    bloodGroup: 'O+',
    zone: 'Avadi',
    lastDonationDate: '2026-05-20', // Recent donor (< 3 months)
    email: 'karthik.raja@email.com',
    age: 26,
    weight: 72,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 4,
    badges: ['🩸 First Donation'],
    status: 'Recent Donor'
  },
  {
    id: 'DON-002',
    name: 'Priya Dharshini',
    phone: '9845123789',
    bloodGroup: 'B+',
    zone: 'Villivakkam',
    lastDonationDate: '2026-02-10', // Eligible (> 3 months)
    email: 'priya.d@email.com',
    age: 23,
    weight: 58,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 6,
    badges: ['🩸 First Donation', '🏅 5 Donations'],
    status: 'Available'
  },
  {
    id: 'DON-003',
    name: 'Arun Kumar',
    phone: '9123456780',
    bloodGroup: 'A-',
    zone: 'Anna Nagar',
    lastDonationDate: null, // Never donated - eligible
    email: 'arun.k@email.com',
    age: 31,
    weight: 81,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 0,
    badges: [],
    status: 'Available'
  },
  {
    id: 'DON-004',
    name: 'Deepika Mohan',
    phone: '9988776655',
    bloodGroup: 'O-',
    zone: 'Guindy',
    lastDonationDate: '2026-01-15', // Eligible
    email: 'deepika.m@email.com',
    age: 29,
    weight: 64,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 11,
    badges: ['🩸 First Donation', '🏅 5 Donations', '🏆 Life Saver'],
    status: 'Available'
  },
  {
    id: 'DON-005',
    name: 'Senthil Kumar',
    phone: '9871234560',
    bloodGroup: 'AB+',
    zone: 'Velachery',
    lastDonationDate: '2026-06-01', // Recent (< 3 months)
    email: 'senthil.k@email.com',
    age: 35,
    weight: 85,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 12,
    badges: ['🩸 First Donation', '🏅 5 Donations', '🏆 Life Saver'],
    status: 'Recent Donor'
  },
  {
    id: 'DON-006',
    name: 'Vijay Chandran',
    phone: '9544332211',
    bloodGroup: 'A+',
    zone: 'Tambaram',
    lastDonationDate: '2026-03-25', // Eligible (> 3 months)
    email: 'vijay.c@email.com',
    age: 28,
    weight: 70,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 2,
    badges: ['🩸 First Donation'],
    status: 'Available'
  },
  {
    id: 'DON-007',
    name: 'Abishek Nathan',
    phone: '9655443322',
    bloodGroup: 'O+',
    zone: 'T. Nagar',
    lastDonationDate: null,
    email: 'abishek.n@email.com',
    age: 22,
    weight: 69,
    hasTattoo: true, // Ineligible due to tattoo in last 6 months
    hadFever: false,
    isVerified: false,
    totalDonations: 0,
    badges: [],
    status: 'Ineligible'
  },
  {
    id: 'DON-008',
    name: 'Ramya Selvam',
    phone: '9766554433',
    bloodGroup: 'AB-',
    zone: 'Mylapore',
    lastDonationDate: '2025-12-10', // Eligible
    email: 'ramya.s@email.com',
    age: 27,
    weight: 55,
    hasTattoo: false,
    hadFever: false,
    isVerified: true,
    totalDonations: 3,
    badges: ['🩸 First Donation'],
    status: 'Available'
  },
  {
    id: 'DON-009',
    name: 'Vikram Seth',
    phone: '9000112233',
    bloodGroup: 'B-',
    zone: 'Adyar',
    lastDonationDate: '2026-06-15', // Recent
    email: 'vikram.s@email.com',
    age: 33,
    weight: 78,
    hasTattoo: false,
    hadFever: true, // Ineligible due to fever
    isVerified: true,
    totalDonations: 5,
    badges: ['🩸 First Donation', '🏅 5 Donations'],
    status: 'Recent Donor'
  }
];

export const INITIAL_BLOOD_BANKS: BloodBank[] = [
  {
    id: 'BB-001',
    name: 'Chennai Central Blood Bank',
    zone: 'Anna Nagar',
    phone: '044-26210000',
    address: 'Block E, 2nd Ave, Anna Nagar, Chennai - 600040',
    stocks: {
      'A+': 15, 'A-': 3, 'B+': 22, 'B-': 5,
      'AB+': 8, 'AB-': 2, 'O+': 30, 'O-': 6
    }
  },
  {
    id: 'BB-002',
    name: 'Guindy Red Cross Society',
    zone: 'Guindy',
    phone: '044-22350011',
    address: 'GST Road, Near Guindy Metro Station, Chennai - 600032',
    stocks: {
      'A+': 8, 'A-': 1, 'B+': 12, 'B-': 2,
      'AB+': 4, 'AB-': 0, 'O+': 14, 'O-': 3
    }
  },
  {
    id: 'BB-003',
    name: 'Avadi Community Blood Storage',
    zone: 'Avadi',
    phone: '044-26385566',
    address: 'Avadi Main Road, Near Municipal Office, Chennai - 600054',
    stocks: {
      'A+': 5, 'A-': 0, 'B+': 8, 'B-': 1,
      'AB+': 2, 'AB-': 1, 'O+': 10, 'O-': 1
    }
  },
  {
    id: 'BB-004',
    name: 'Tambaram Apex Donor Centre',
    zone: 'Tambaram',
    phone: '044-22261234',
    address: 'Velachery Main Road, East Tambaram, Chennai - 600059',
    stocks: {
      'A+': 12, 'A-': 4, 'B+': 18, 'B-': 3,
      'AB+': 6, 'AB-': 1, 'O+': 20, 'O-': 4
    }
  },
  {
    id: 'BB-005',
    name: 'Mylapore Charitable Trust Blood Bank',
    zone: 'Mylapore',
    phone: '044-24959999',
    address: 'Luz Church Road, near Luz Corner, Mylapore, Chennai - 600004',
    stocks: {
      'A+': 10, 'A-': 2, 'B+': 14, 'B-': 2,
      'AB+': 5, 'AB-': 2, 'O+': 18, 'O-': 5
    }
  }
];

export const INITIAL_CAMPS: BloodCamp[] = [
  {
    id: 'CAMP-001',
    title: 'Mega Emergency Blood Drive',
    organizer: 'Rotary Club of Chennai',
    date: '2026-07-18', // Upcoming
    location: 'Anna Nagar Community Hall',
    zone: 'Anna Nagar',
    time: '09:00 AM - 04:00 PM',
    registeredCount: 45
  },
  {
    id: 'CAMP-002',
    title: 'Youth Blood Donation Camp',
    organizer: 'IIT Madras NSS Wing',
    date: '2026-07-22',
    location: 'SAC Multi-purpose Hall, IIT Campus',
    zone: 'Guindy',
    time: '10:00 AM - 05:00 PM',
    registeredCount: 88
  },
  {
    id: 'CAMP-003',
    title: 'Life Savers Camp Velachery',
    organizer: 'Chennai Lions Club',
    date: '2026-07-26',
    location: 'Phoenix Marketcity Convention Area',
    zone: 'Velachery',
    time: '08:30 AM - 03:30 PM',
    registeredCount: 32
  }
];

export const INITIAL_REQUESTS: EmergencyRequest[] = [
  {
    id: 'REQ-001',
    hospitalName: 'Apollo Hospital Greams Road',
    contactPhone: '9444012345',
    bloodGroup: 'O-',
    zone: 'Mylapore',
    urgency: 'Critical',
    unitsRequired: 3,
    requestedAt: '2026-07-14T21:30:00Z',
    status: 'Active',
    responsesCount: 1,
    notifiedDonorsCount: 4
  },
  {
    id: 'REQ-002',
    hospitalName: 'Fortis Malar Hospital',
    contactPhone: '9500054321',
    bloodGroup: 'B+',
    zone: 'Adyar',
    urgency: 'Urgent',
    unitsRequired: 2,
    requestedAt: '2026-07-14T19:45:00Z',
    status: 'Active',
    responsesCount: 2,
    notifiedDonorsCount: 8
  },
  {
    id: 'REQ-003',
    hospitalName: 'Madras Medical Mission',
    contactPhone: '9123400000',
    bloodGroup: 'A+',
    zone: 'Anna Nagar',
    urgency: 'Normal',
    unitsRequired: 5,
    requestedAt: '2026-07-13T10:00:00Z',
    status: 'Fulfilled',
    responsesCount: 5,
    notifiedDonorsCount: 12
  }
];

// Past demand trends for the last 6 months (Jan - June) + forecast for July-August
export interface DemandRecord {
  month: string;
  requests: number;
  fulfilled: number;
  urgencyCritical: number;
  urgencyNormal: number;
  topBloodGroup: string;
}

export const HISTORICAL_DEMAND: DemandRecord[] = [
  { month: 'Jan 26', requests: 45, fulfilled: 42, urgencyCritical: 15, urgencyNormal: 30, topBloodGroup: 'O+' },
  { month: 'Feb 26', requests: 52, fulfilled: 48, urgencyCritical: 18, urgencyNormal: 34, topBloodGroup: 'A+' },
  { month: 'Mar 26', requests: 68, fulfilled: 62, urgencyCritical: 25, urgencyNormal: 43, topBloodGroup: 'O-' },
  { month: 'Apr 26', requests: 75, fulfilled: 70, urgencyCritical: 30, urgencyNormal: 45, topBloodGroup: 'B+' },
  { month: 'May 26', requests: 90, fulfilled: 81, urgencyCritical: 42, urgencyNormal: 48, topBloodGroup: 'O+' },
  { month: 'Jun 26', requests: 82, fulfilled: 77, urgencyCritical: 35, urgencyNormal: 47, topBloodGroup: 'O-' }
];

export const JULY_AUGUST_FORECAST = {
  text: "High risk of O- and B- group shortages in Avadi and Tambaram zones due to a seasonal rise in elective surgeries. Anticipated demand will spike by 15% in late July.",
  recommendations: [
    "Pre-emptively schedule regular donation drives in Anna Nagar and Tambaram colleges.",
    "Alert O- and A- universal donors who are passing their 3-month eligibility window.",
    "Direct mobile donation vans to Guindy Industrial Area on weekends."
  ],
  predictedShortages: [
    { group: 'O-', risk: 'Critical 🔴', predictedNeed: 18, currentStock: 4 },
    { group: 'B-', risk: 'High 🟠', predictedNeed: 12, currentStock: 3 },
    { group: 'A-', risk: 'Medium 🟡', predictedNeed: 10, currentStock: 5 }
  ]
};
