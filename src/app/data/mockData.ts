export interface HealthRecord {
  id: string;
  date: string;
  bp: string;
  hemoglobin: number;
  sugar: number;
  weight: number;
  temperature: number;
}

export interface PostnatalHealthRecord {
  id: string;
  date: string;
  bp: string;
  temperature: number;
  bleedingLevel: 'normal' | 'moderate' | 'heavy';
  energyLevel: 'good' | 'moderate' | 'low';
  painLevel?: number; // 0-10 scale
}

export interface VaccinationRecord {
  name: string;
  date: string;
  dueDate: string;
  completed: boolean;
  ageInWeeks: number;
}

export interface WeightRecord {
  date: string;
  weight: number; // in kg
  weekNumber: number;
}

export interface FeedingRecord {
  date: string;
  time: string;
  type: 'breastfeeding' | 'formula' | 'mixed';
  duration?: number; // in minutes
}

export interface NewbornData {
  name: string;
  dateOfBirth: string;
  weight: number; // current weight in kg
  weightHistory: WeightRecord[]; // weekly weight tracking
  feedingStatus: 'breastfeeding' | 'formula' | 'mixed';
  lastFeedingTime: string;
  sleepHours: number;
  feedingHistory?: FeedingRecord[]; // daily feeding log
  nextVaccination: {
    name: string;
    date: string;
  };
  completedVaccinations: string[];
  vaccinationSchedule: VaccinationRecord[]; // Full vaccination schedule
}

export interface AshaFollowUp {
  id: string;
  scheduledDate: string;
  status: 'completed' | 'pending' | 'missed';
  notes?: string;
}

export interface Mother {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  village: string;
  pregnancyWeek: number;
  riskLevel: 'low' | 'medium' | 'high';
  healthRecords: HealthRecord[];
  nextAncVisit: string;
  isPostnatal: boolean;
  deliveryDate?: string;
  deliveryType?: 'normal' | 'c-section';
  postnatalWeek?: number;
  postnatalStatus?: 'normal' | 'slow' | 'critical';
  postnatalHealthRecords?: PostnatalHealthRecord[];
  newbornData?: NewbornData;
  ashaFollowUps?: AshaFollowUp[];
  criticalAlerts?: string[];
  mentalHealthScore?: number; // 0-10 scale for postpartum depression screening
  lastMentalHealthCheck?: string;
}

export const mockMothers: Mother[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    age: 26,
    bloodGroup: 'O+',
    village: 'Rampur',
    pregnancyWeek: 12,
    riskLevel: 'low',
    nextAncVisit: '2026-03-28',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h1',
        date: '2026-03-15',
        bp: '120/80',
        hemoglobin: 11.5,
        sugar: 95,
        weight: 62,
        temperature: 98.4,
      },
      {
        id: 'h2',
        date: '2026-03-08',
        bp: '118/78',
        hemoglobin: 11.2,
        sugar: 92,
        weight: 61,
        temperature: 98.6,
      },
    ],
  },
  {
    id: '2',
    name: 'Sunita Devi',
    age: 32,
    bloodGroup: 'A+',
    village: 'Rampur',
    pregnancyWeek: 28,
    riskLevel: 'high',
    nextAncVisit: '2026-03-25',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h3',
        date: '2026-03-15',
        bp: '145/95',
        hemoglobin: 9.2,
        sugar: 135,
        weight: 78,
        temperature: 99.1,
      },
      {
        id: 'h4',
        date: '2026-03-08',
        bp: '142/92',
        hemoglobin: 9.0,
        sugar: 130,
        weight: 77,
        temperature: 98.8,
      },
    ],
  },
  {
    id: '3',
    name: 'Anjali Verma',
    age: 24,
    bloodGroup: 'B+',
    village: 'Lakshmipur',
    pregnancyWeek: 20,
    riskLevel: 'medium',
    nextAncVisit: '2026-03-30',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h5',
        date: '2026-03-14',
        bp: '130/85',
        hemoglobin: 10.5,
        sugar: 110,
        weight: 68,
        temperature: 98.5,
      },
    ],
  },
  {
    id: '4',
    name: 'Rekha Singh',
    age: 28,
    bloodGroup: 'AB+',
    village: 'Bhagalpur',
    pregnancyWeek: 16,
    riskLevel: 'low',
    nextAncVisit: '2026-04-02',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h6',
        date: '2026-03-12',
        bp: '115/75',
        hemoglobin: 12.0,
        sugar: 88,
        weight: 64,
        temperature: 98.2,
      },
    ],
  },
  {
    id: '5',
    name: 'Meena Kumari',
    age: 30,
    bloodGroup: 'O-',
    village: 'Lakshmipur',
    pregnancyWeek: 32,
    riskLevel: 'medium',
    nextAncVisit: '2026-03-27',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h7',
        date: '2026-03-16',
        bp: '135/88',
        hemoglobin: 10.0,
        sugar: 105,
        weight: 72,
        temperature: 98.7,
      },
    ],
  },
  {
    id: '6',
    name: 'Kavita Yadav',
    age: 22,
    bloodGroup: 'A-',
    village: 'Rampur',
    pregnancyWeek: 8,
    riskLevel: 'low',
    nextAncVisit: '2026-04-05',
    isPostnatal: false,
    healthRecords: [
      {
        id: 'h8',
        date: '2026-03-18',
        bp: '118/76',
        hemoglobin: 11.8,
        sugar: 90,
        weight: 58,
        temperature: 98.3,
      },
    ],
  },
  // Postnatal Mother Example
  {
    id: '7',
    name: 'Radha Patel',
    age: 27,
    bloodGroup: 'B+',
    village: 'Rampur',
    pregnancyWeek: 40,
    riskLevel: 'low',
    nextAncVisit: '2026-03-24',
    isPostnatal: true,
    deliveryDate: '2026-03-08',
    deliveryType: 'normal',
    postnatalWeek: 2,
    postnatalStatus: 'normal',
    mentalHealthScore: 8,
    lastMentalHealthCheck: '2026-03-22',
    healthRecords: [],
    postnatalHealthRecords: [
      {
        id: 'pn1',
        date: '2026-03-22',
        bp: '118/78',
        temperature: 98.6,
        bleedingLevel: 'normal',
        energyLevel: 'good',
        painLevel: 2,
      },
      {
        id: 'pn2',
        date: '2026-03-15',
        bp: '120/80',
        temperature: 98.4,
        bleedingLevel: 'moderate',
        energyLevel: 'moderate',
        painLevel: 4,
      },
    ],
    newbornData: {
      name: 'Baby Patel',
      dateOfBirth: '2026-03-08',
      weight: 3.2,
      weightHistory: [
        { date: '2026-03-08', weight: 3.0, weekNumber: 0 },
        { date: '2026-03-15', weight: 3.1, weekNumber: 1 },
        { date: '2026-03-22', weight: 3.2, weekNumber: 2 },
      ],
      feedingStatus: 'breastfeeding',
      lastFeedingTime: '2026-03-28T14:30:00',
      sleepHours: 16,
      feedingHistory: [
        { date: '2026-03-28', time: '14:30', type: 'breastfeeding', duration: 20 },
        { date: '2026-03-28', time: '11:00', type: 'breastfeeding', duration: 25 },
        { date: '2026-03-28', time: '08:00', type: 'breastfeeding', duration: 22 },
      ],
      nextVaccination: {
        name: 'BCG',
        date: '2026-03-31',
      },
      completedVaccinations: ['Hepatitis B (Birth Dose)', 'OPV 0'],
      vaccinationSchedule: [
        { name: 'Hepatitis B (Birth)', date: '2026-03-08', dueDate: '2026-03-08', completed: true, ageInWeeks: 0 },
        { name: 'OPV 0', date: '2026-03-08', dueDate: '2026-03-08', completed: true, ageInWeeks: 0 },
        { name: 'BCG', date: '', dueDate: '2026-03-31', completed: false, ageInWeeks: 3 },
        { name: 'OPV 1', date: '', dueDate: '2026-04-19', completed: false, ageInWeeks: 6 },
        { name: 'Pentavalent 1', date: '', dueDate: '2026-04-19', completed: false, ageInWeeks: 6 },
        { name: 'Rotavirus 1', date: '', dueDate: '2026-04-19', completed: false, ageInWeeks: 6 },
        { name: 'OPV 2', date: '', dueDate: '2026-05-17', completed: false, ageInWeeks: 10 },
        { name: 'Pentavalent 2', date: '', dueDate: '2026-05-17', completed: false, ageInWeeks: 10 },
        { name: 'Rotavirus 2', date: '', dueDate: '2026-05-17', completed: false, ageInWeeks: 10 },
        { name: 'OPV 3', date: '', dueDate: '2026-06-14', completed: false, ageInWeeks: 14 },
        { name: 'Pentavalent 3', date: '', dueDate: '2026-06-14', completed: false, ageInWeeks: 14 },
        { name: 'Rotavirus 3', date: '', dueDate: '2026-06-14', completed: false, ageInWeeks: 14 },
        { name: 'IPV', date: '', dueDate: '2026-06-14', completed: false, ageInWeeks: 14 },
      ],
    },
    ashaFollowUps: [
      {
        id: 'af1',
        scheduledDate: '2026-03-10',
        status: 'completed',
        notes: 'Mother and baby doing well. Normal recovery.',
      },
      {
        id: 'af2',
        scheduledDate: '2026-03-17',
        status: 'completed',
        notes: 'Breastfeeding established. No complications.',
      },
      {
        id: 'af3',
        scheduledDate: '2026-03-24',
        status: 'pending',
      },
    ],
    criticalAlerts: [],
  },
  // Postnatal Mother with Medium Risk
  {
    id: '8',
    name: 'Geeta Sharma',
    age: 33,
    bloodGroup: 'O+',
    village: 'Lakshmipur',
    pregnancyWeek: 40,
    riskLevel: 'medium',
    nextAncVisit: '2026-03-23',
    isPostnatal: true,
    deliveryDate: '2026-03-15',
    deliveryType: 'c-section',
    postnatalWeek: 1,
    postnatalStatus: 'slow',
    mentalHealthScore: 5,
    lastMentalHealthCheck: '2026-03-22',
    healthRecords: [],
    postnatalHealthRecords: [
      {
        id: 'pn3',
        date: '2026-03-22',
        bp: '135/88',
        temperature: 99.2,
        bleedingLevel: 'moderate',
        energyLevel: 'low',
        painLevel: 7,
      },
    ],
    newbornData: {
      name: 'Baby Sharma',
      dateOfBirth: '2026-03-15',
      weight: 2.9,
      weightHistory: [
        { date: '2026-03-15', weight: 2.8, weekNumber: 0 },
        { date: '2026-03-22', weight: 2.9, weekNumber: 1 },
      ],
      feedingStatus: 'mixed',
      lastFeedingTime: '2026-03-28T15:00:00',
      sleepHours: 14,
      feedingHistory: [
        { date: '2026-03-28', time: '15:00', type: 'breastfeeding', duration: 15 },
        { date: '2026-03-28', time: '12:30', type: 'formula', duration: 20 },
        { date: '2026-03-28', time: '09:00', type: 'breastfeeding', duration: 18 },
      ],
      nextVaccination: {
        name: 'Hepatitis B',
        date: '2026-03-30',
      },
      completedVaccinations: ['OPV 0'],
      vaccinationSchedule: [
        { name: 'Hepatitis B (Birth)', date: '', dueDate: '2026-03-15', completed: false, ageInWeeks: 0 },
        { name: 'OPV 0', date: '2026-03-15', dueDate: '2026-03-15', completed: true, ageInWeeks: 0 },
        { name: 'BCG', date: '', dueDate: '2026-04-05', completed: false, ageInWeeks: 3 },
        { name: 'Hepatitis B', date: '', dueDate: '2026-03-30', completed: false, ageInWeeks: 2 },
        { name: 'OPV 1', date: '', dueDate: '2026-04-26', completed: false, ageInWeeks: 6 },
        { name: 'Pentavalent 1', date: '', dueDate: '2026-04-26', completed: false, ageInWeeks: 6 },
        { name: 'Rotavirus 1', date: '', dueDate: '2026-04-26', completed: false, ageInWeeks: 6 },
        { name: 'OPV 2', date: '', dueDate: '2026-05-24', completed: false, ageInWeeks: 10 },
        { name: 'Pentavalent 2', date: '', dueDate: '2026-05-24', completed: false, ageInWeeks: 10 },
        { name: 'Rotavirus 2', date: '', dueDate: '2026-05-24', completed: false, ageInWeeks: 10 },
      ],
    },
    ashaFollowUps: [
      {
        id: 'af4',
        scheduledDate: '2026-03-17',
        status: 'completed',
        notes: 'Mother experiencing fatigue. Advised rest and nutrition.',
      },
      {
        id: 'af5',
        scheduledDate: '2026-03-23',
        status: 'pending',
      },
    ],
    criticalAlerts: [
      'Monitor blood pressure closely',
      'Ensure adequate rest and nutrition',
      'Watch for signs of infection at C-section incision',
    ],
  },
];

export const governmentStats = {
  totalPregnancies: 245,
  highRiskCases: 18,
  mediumRiskCases: 52,
  lowRiskCases: 175,
  missedAncVisits: 12,
  villageData: [
    { village: 'Rampur', total: 85, high: 6, medium: 18, low: 61 },
    { village: 'Lakshmipur', total: 62, high: 5, medium: 14, low: 43 },
    { village: 'Bhagalpur', total: 48, high: 3, medium: 10, low: 35 },
    { village: 'Sundarpur', total: 50, high: 4, medium: 10, low: 36 },
  ],
  monthlyData: [
    { month: 'Jan', registrations: 78, highRisk: 5 },
    { month: 'Feb', registrations: 82, highRisk: 6 },
    { month: 'Mar', registrations: 85, highRisk: 7 },
  ],
};