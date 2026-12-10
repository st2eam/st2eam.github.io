import { EASE_OUT_CSS } from '@/lib/ease';

export {
  EASE_DRAWER as easeDrawer,
  EASE_OUT as easeOut,
  SPRING_LAYOUT as layoutSpring,
} from '@/lib/ease';
export const easeOutCss = EASE_OUT_CSS;

export const tabsSpring = { type: 'spring', stiffness: 245, damping: 36, mass: 1.2 } as const;
export const instant = { duration: 0 } as const;
