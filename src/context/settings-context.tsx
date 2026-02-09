'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface LlmSettings {
  model: string;
  temperature: number;
  topP: number;
  topK: number;
  apiKey?: string;
  apiUrl?: string;
}

interface SettingsContextType {
  settings: LlmSettings;
  setSettings: (settings: LlmSettings) => void;
}

const defaultSettings: LlmSettings = {
  model: 'gemini-2.5-flash',
  temperature: 0.7,
  topP: 1,
  topK: 40,
  apiKey: '',
  apiUrl: '',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<LlmSettings>(defaultSettings);

  return (
    <SettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettingsContext() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettingsContext must be used within a SettingsProvider');
  }
  return context;
}
