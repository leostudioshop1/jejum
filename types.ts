export enum FastingState {
  EATING = 'EATING',
  FASTING = 'FASTING',
}

export interface Plan {
  id: string;
  name: string;
  fastHours: number;
  eatHours: number;
  description: string;
}

export interface FastingSession {
  id: string;
  startTime: number; // timestamp
  endTime?: number; // timestamp (undefined if active)
  targetDurationHours: number;
  planId: string;
}

export interface UserSettings {
  currentPlanId: string;
  notificationsEnabled: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
