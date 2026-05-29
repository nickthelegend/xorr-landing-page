import { Cpu, FlaskConical, HelpCircle, FileText } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type AppNavItem = {
  name: string;
  url: string;
  icon: LucideIcon;
  disabled?: boolean;
};

export const APP_NAV_ITEMS: AppNavItem[] = [
  { name: 'Features', url: '#features', icon: Cpu },
  { name: 'Methodology', url: '#methodology', icon: HelpCircle },
  { name: 'Terminal', url: '#terminal', icon: FlaskConical },
  { name: 'Xorr Docs', url: '#docs', icon: FileText },
];
