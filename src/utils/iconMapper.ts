import {
  HiPlus,
  HiUsers,
  HiLink,
  HiShieldCheck,
  HiCalendar,
  HiClock,
  HiLocationMarker,
  HiCurrencyDollar,
  HiDocumentText,
} from 'react-icons/hi';
import type { IconType } from 'react-icons';

// Map icon string names to actual icon components
const iconMap: Record<string, IconType> = {
  HiPlus,
  HiUsers,
  HiLink,
  HiShieldCheck,
  HiCalendar,
  HiClock,
  HiLocationMarker,
  HiCurrencyDollar,
  HiDocumentText,
};

export const getIcon = (iconName: string): IconType => {
  return iconMap[iconName] || HiPlus; // Default to HiPlus if not found
};
