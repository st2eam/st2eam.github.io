export const easeOut = [0.16, 1, 0.3, 1] as const;
export const easeDrawer = [0.32, 0.72, 0, 1] as const;
export const easeOutCss = `cubic-bezier(${easeOut.join(', ')})`;
export const easeDrawerCss = `cubic-bezier(${easeDrawer.join(', ')})`;

export const layoutSpring = { type: 'spring', stiffness: 360, damping: 32, mass: 0.6 } as const;
export const tabsSpring = { type: 'spring', stiffness: 245, damping: 36, mass: 1.2 } as const;
export const instant = { duration: 0 } as const;
