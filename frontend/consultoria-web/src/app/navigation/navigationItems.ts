import type { ComponentType } from 'react';
import type { SvgIconProps } from '@mui/material/SvgIcon';

import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';

export interface NavigationItem {
  label: string;
  path: string;
  icon: ComponentType<SvgIconProps>;
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: DashboardRoundedIcon,
  },
  {
    label: 'Áreas',
    path: '/areas',
    icon: CategoryRoundedIcon,
  },
  {
    label: 'Consultores',
    path: '/consultores',
    icon: PeopleAltRoundedIcon,
  },
  {
    label: 'Paquetes',
    path: '/paquetes',
    icon: Inventory2RoundedIcon,
  },
  {
    label: 'Reportes',
    path: '/reportes',
    icon: AssessmentRoundedIcon,
  },
];

export function getPageTitle(pathname: string): string {
  const navigationItem = navigationItems.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
  );

  return navigationItem?.label ?? 'Consultoria Web';
}
