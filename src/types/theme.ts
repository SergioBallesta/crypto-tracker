import { createContext, useContext } from 'react';
import type { Currency } from './crypto';

export interface Theme {
  bg: string;
  card: string;
  cardHover: string;
  border: string;
  text: string;
  textDim: string;
  accent: string;
  green: string;
  red: string;
  surface: string;
  inputBg: string;
  glow: string;
}

export const darkTheme: Theme = {
  bg: '#0a0e17',
  card: '#111827',
  cardHover: '#1a2332',
  border: '#1e293b',
  text: '#e2e8f0',
  textDim: '#64748b',
  accent: '#38bdf8',
  green: '#00e676',
  red: '#ff1744',
  surface: '#0f172a',
  inputBg: '#1e293b',
  glow: '0 0 30px rgba(56,189,248,0.08)',
};

export const lightTheme: Theme = {
  bg: '#f1f5f9',
  card: '#ffffff',
  cardHover: '#f8fafc',
  border: '#e2e8f0',
  text: '#0f172a',
  textDim: '#64748b',
  accent: '#0284c7',
  green: '#16a34a',
  red: '#dc2626',
  surface: '#e2e8f0',
  inputBg: '#f1f5f9',
  glow: '0 1px 3px rgba(0,0,0,0.08)',
};

export interface AppContextType {
  theme: Theme;
  dark: boolean;
  currency: Currency;
}

export const AppContext = createContext<AppContextType>({
  theme: darkTheme,
  dark: true,
  currency: 'usd',
});

export const useAppContext = () => useContext(AppContext);
