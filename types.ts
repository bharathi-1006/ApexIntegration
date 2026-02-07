
export enum UserRole {
  CITIZEN = 'Citizen',
  POLICE_WSD = 'Police (Women Safety Dept.)',
  POLICE_MEN = 'Police (General)',
}

export interface Incident {
  id: string;
  title: string;
  type: string;
  description: string;
  time: string;
  status: 'Active' | 'Pending' | 'Resolved';
  priority: 'High' | 'Medium' | 'Low';
  assignedOfficer: string;
  position: { top: string; left: string };
  reportedBy?: string;
  evidenceStatus: 'Pending' | 'Collected' | 'Under Review';
  detectionImage?: string; 
  detectedCriminal?: string; 
}

export interface Alert {
  id: string;
  text: string;
  priority: 'High' | 'Medium';
}

export interface DetectionAlert {
  id: string;
  criminalName: string;
  severity: 'Critical' | 'High' | 'Medium';
  location: string;
  timestamp: string;
  image: string; // Live capture
  history?: string;
  dbPhoto?: string; // Reference photo from DB
}

export interface CrowdMetrics {
  peopleCount: number;
  densityLabel: 'Low' | 'Medium' | 'High' | 'Critical';
  riskScore: number;
  densityZones: number[]; // Array of [ymin, xmin, ymax, xmax] flattened or chunks
}

export interface AIAnalysisResult {
  detected: boolean;
  events: Array<{
    type: 'Violence' | 'Weapon' | 'Accident' | 'Fire' | 'Crowd' | 'Intrusion' | 'AbandonedObject' | 'Safe';
    confidence: number;
    description: string;
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
  }>;
  safetyScore: number;
  crowd: CrowdMetrics;
}
