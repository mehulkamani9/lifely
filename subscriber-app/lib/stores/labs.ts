import { create } from 'zustand';

export interface LabMarker {
  name: string;
  value: number | string;
  unit: string;
  referenceRange: {
    min?: number;
    max?: number;
    normal?: string;
  };
  status: 'normal' | 'low' | 'high' | 'critical';
  flag?: string; // H, L, HH, LL, etc.
}

export interface LabResult {
  id: string;
  testDate: string; // ISO date
  testName: string;
  testType: 'blood' | 'urine' | 'stool' | 'imaging' | 'other';
  status: 'pending' | 'reviewed' | 'action_needed';
  uploadDate: string; // ISO date
  fileName: string;
  fileUrl?: string;
  markers: LabMarker[];
  counselorNotes?: string;
  tags?: string[];
}

export interface TestSchedule {
  id: string;
  testName: string;
  dueDate: string; // ISO date
  frequency?: string; // e.g., "Every 3 months"
  lastCompleted?: string; // ISO date
  status: 'upcoming' | 'overdue' | 'completed';
}

interface LabsState {
  results: LabResult[];
  schedule: TestSchedule[];

  // Actions
  addLabResult: (result: Omit<LabResult, 'id' | 'uploadDate' | 'status'>) => void;
  updateLabResult: (id: string, updates: Partial<LabResult>) => void;
  deleteLabResult: (id: string) => void;
  addCounselorNote: (id: string, note: string) => void;
  markAsReviewed: (id: string) => void;
  getMarkerHistory: (markerName: string) => Array<{ date: string; value: number }>;
}

export const useLabsStore = create<LabsState>((set, get) => ({
  // Initial state with mock data
  results: [
    {
      id: 'lab-001',
      testDate: '2024-09-15T09:00:00Z',
      testName: 'Complete Blood Count (CBC)',
      testType: 'blood',
      status: 'reviewed',
      uploadDate: '2024-09-16T10:00:00Z',
      fileName: 'CBC_Sept_2024.pdf',
      markers: [
        {
          name: 'Hemoglobin',
          value: 13.2,
          unit: 'g/dL',
          referenceRange: { min: 12.0, max: 16.0 },
          status: 'normal',
        },
        {
          name: 'WBC Count',
          value: 7500,
          unit: 'cells/μL',
          referenceRange: { min: 4000, max: 11000 },
          status: 'normal',
        },
        {
          name: 'Platelets',
          value: 220000,
          unit: 'cells/μL',
          referenceRange: { min: 150000, max: 450000 },
          status: 'normal',
        },
        {
          name: 'RBC Count',
          value: 4.5,
          unit: 'million/μL',
          referenceRange: { min: 4.0, max: 5.5 },
          status: 'normal',
        },
      ],
      counselorNotes: 'All blood counts are within normal range. Continue current protocol.',
      tags: ['routine', 'baseline'],
    },
    {
      id: 'lab-002',
      testDate: '2024-08-01T09:00:00Z',
      testName: 'Vitamin D3',
      testType: 'blood',
      status: 'reviewed',
      uploadDate: '2024-08-02T10:00:00Z',
      fileName: 'VitaminD_Aug_2024.pdf',
      markers: [
        {
          name: 'Vitamin D (25-OH)',
          value: 28,
          unit: 'ng/mL',
          referenceRange: { min: 30, max: 100 },
          status: 'low',
          flag: 'L',
        },
      ],
      counselorNotes: 'Vitamin D is slightly low. Increased supplementation recommended.',
      tags: ['vitamin', 'follow-up'],
    },
    {
      id: 'lab-003',
      testDate: '2024-07-10T09:00:00Z',
      testName: 'Thyroid Panel',
      testType: 'blood',
      status: 'reviewed',
      uploadDate: '2024-07-11T10:00:00Z',
      fileName: 'Thyroid_July_2024.pdf',
      markers: [
        {
          name: 'TSH',
          value: 2.5,
          unit: 'mIU/L',
          referenceRange: { min: 0.4, max: 4.0 },
          status: 'normal',
        },
        {
          name: 'Free T4',
          value: 1.2,
          unit: 'ng/dL',
          referenceRange: { min: 0.8, max: 1.8 },
          status: 'normal',
        },
        {
          name: 'Free T3',
          value: 3.1,
          unit: 'pg/mL',
          referenceRange: { min: 2.3, max: 4.2 },
          status: 'normal',
        },
      ],
      counselorNotes: 'Thyroid function is optimal. No adjustments needed.',
      tags: ['thyroid', 'hormone'],
    },
  ],

  schedule: [
    {
      id: 'sched-001',
      testName: 'Complete Blood Count',
      dueDate: '2024-12-15T09:00:00Z',
      frequency: 'Every 3 months',
      lastCompleted: '2024-09-15T09:00:00Z',
      status: 'upcoming',
    },
    {
      id: 'sched-002',
      testName: 'Vitamin D3',
      dueDate: '2024-11-01T09:00:00Z',
      frequency: 'Every 3 months',
      lastCompleted: '2024-08-01T09:00:00Z',
      status: 'upcoming',
    },
  ],

  // Actions
  addLabResult: (result) =>
    set((state) => ({
      results: [
        {
          ...result,
          id: `lab-${Date.now()}`,
          uploadDate: new Date().toISOString(),
          status: 'pending',
        },
        ...state.results,
      ],
    })),

  updateLabResult: (id, updates) =>
    set((state) => ({
      results: state.results.map((result) =>
        result.id === id ? { ...result, ...updates } : result
      ),
    })),

  deleteLabResult: (id) =>
    set((state) => ({
      results: state.results.filter((result) => result.id !== id),
    })),

  addCounselorNote: (id, note) =>
    set((state) => ({
      results: state.results.map((result) =>
        result.id === id ? { ...result, counselorNotes: note } : result
      ),
    })),

  markAsReviewed: (id) =>
    set((state) => ({
      results: state.results.map((result) =>
        result.id === id ? { ...result, status: 'reviewed' as const } : result
      ),
    })),

  getMarkerHistory: (markerName) => {
    const { results } = get();
    const history: Array<{ date: string; value: number }> = [];

    results.forEach((result) => {
      const marker = result.markers.find((m) => m.name === markerName);
      if (marker && typeof marker.value === 'number') {
        history.push({
          date: result.testDate,
          value: marker.value,
        });
      }
    });

    // Sort by date (oldest first)
    return history.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  },
}));
