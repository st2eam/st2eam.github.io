import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { easeOut } from '@/styles/motion';
import styles from './index.module.less';

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const previousPath = useRef(pathname);
  const routeChanged = previousPath.current !== pathname;

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      className={styles.route}
      initial={routeChanged && !reduce ? { opacity: 0.88 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.18, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
