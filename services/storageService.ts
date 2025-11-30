import { FastingSession, UserSettings } from '../types';
import { DEFAULT_PLAN_ID } from '../constants';

const KEYS = {
  CURRENT_SESSION: 'fasting_app_current_session',
  HISTORY: 'fasting_app_history',
  SETTINGS: 'fasting_app_settings',
};

export const StorageService = {
  saveCurrentSession: (session: FastingSession | null) => {
    if (session) {
      localStorage.setItem(KEYS.CURRENT_SESSION, JSON.stringify(session));
    } else {
      localStorage.removeItem(KEYS.CURRENT_SESSION);
    }
  },

  getCurrentSession: (): FastingSession | null => {
    const data = localStorage.getItem(KEYS.CURRENT_SESSION);
    return data ? JSON.parse(data) : null;
  },

  saveHistory: (history: FastingSession[]) => {
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(history));
  },

  getHistory: (): FastingSession[] => {
    const data = localStorage.getItem(KEYS.HISTORY);
    return data ? JSON.parse(data) : [];
  },

  saveSettings: (settings: UserSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  getSettings: (): UserSettings => {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : { currentPlanId: DEFAULT_PLAN_ID, notificationsEnabled: false };
  },
};
