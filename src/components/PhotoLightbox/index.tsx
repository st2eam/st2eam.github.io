import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import CameraAlt from '@mui/icons-material/CameraAlt';
import Camera from '@mui/icons-material/Camera';
import Iso from '@mui/icons-material/Iso';
import ShutterSpeed from '@mui/icons-material/ShutterSpeed';
import CalendarToday from '@mui/icons-material/CalendarToday';
import RefreshIcon from '@mui/icons-material/Refresh';
import OriginalIcon from '@mui/icons-material/PhotoSizeSelectActual';
import CheckIcon from '@mui/icons-material/Check';
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  type Variants,
} from 'motion/react';
import type { PhotoConfig, ExifData } from '@/config/photos';
import { easeDrawer, easeOut, easeOutCss } from '@/styles/motion';
import styles from './index.module.less';

const SWIPE_THRESHOLD = 50;
const SWIPE_RATIO = 1.5;
const SWIPE_MAX_TIME = 500;

type Swap = { direction: number; reduce: boolean };

const slideVariants: Variants = {
  enter: ({ direction, reduce }: Swap) => ({ x: reduce ? 0 : direction * 24, opacity: 0 }),
  active: ({ reduce }: Swap) => ({
    x: 0,
    opacity: 1,
    transition: { duration: reduce ? 0.1 : 0.28, ease: reduce ? easeOut : easeDrawer },
  }),
  exit: ({ direction, reduce }: Swap) => ({
    x: reduce ? 0 : direction * -24,
    opacity: 0,
    transition: { duration: reduce ? 0.1 : 0.28, ease: reduce ? easeOut : easeDrawer },
  }),
};

function PhotoSlide({
  src,
  alt,
  loading,
  swap,
}: {
  src: string;
  alt: string;
  loading: boolean;
  swap: Swap;
}) {
  const present = useIsPresent();
  return (
    <motion.div
      className={styles.slide}
      variants={slideVariants}
      custom={swap}
      initial="enter"
      animate="active"
      exit="exit"
      aria-hidden={!present || undefined}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className={loading ? styles.photoLoading : undefined}
      />
    </motion.div>
  );
}

function ExifBar({ exif }: { exif: ExifData }) {
  const exposure = [exif.focalLength, exif.aperture, exif.shutterSpeed].filter(Boolean).join('  ');
  const items = [
    { icon: <CameraAlt />, label: exif.model },
    { icon: <Camera />, label: exif.lens },
    { icon: <ShutterSpeed />, label: exposure },
    { icon: <Iso />, label: exif.iso ? `ISO ${exif.iso}` : undefined },
    { icon: <CalendarToday />, label: exif.date },
  ].filter(item => item.label);

  return (
    items.length > 0 && (
      <ul className={styles.exifBar} aria-label="拍摄参数">
        {items.map(({ icon, label }, index) => (
          <li key={index}>
            {icon}
            <span>{label}</span>
          </li>
        ))}
      </ul>
    )
  );
}

interface PhotoLightboxProps {
  images: PhotoConfig[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

type Original = { status: 'idle' | 'loading' | 'loaded' | 'error'; src?: string };
const idle: Original = { status: 'idle' };
const labels = {
  idle: '查看原图',
  loading: '加载中…',
  loaded: '已加载原图',
  error: '重试加载原图',
};

export default function PhotoLightbox({
  images,
  currentIndex,
  onNavigate,
  onClose,
}: PhotoLightboxProps) {
  const reduce = useReducedMotion() ?? false;
  const selected = images[currentIndex];
  const open = Boolean(selected);
  const [frame, setFrame] = useState({ index: -1, direction: 0 });
  const [original, setOriginal] = useState<Original>(idle);
  const request = useRef<HTMLImageElement | null>(null);
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);

  if (open && currentIndex !== frame.index) {
    setFrame({
      index: currentIndex,
      direction: frame.index < 0 ? 0 : Math.sign(currentIndex - frame.index),
    });
  }

  const image = images[frame.index];
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;

  useLayoutEffect(() => {
    setOriginal(idle);
    touchStart.current = null;
    return () => {
      if (!request.current) return;
      request.current.onload = null;
      request.current.onerror = null;
      request.current = null;
    };
  }, [selected?.id]);

  useEffect(() => {
    if (!open) return;

    const navigateByKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft' && hasPrevious) {
        event.preventDefault();
        onNavigate(currentIndex - 1);
      } else if (event.key === 'ArrowRight' && hasNext) {
        event.preventDefault();
        onNavigate(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', navigateByKey);
    return () => window.removeEventListener('keydown', navigateByKey);
  }, [currentIndex, hasNext, hasPrevious, onNavigate, open]);

  function loadOriginal() {
    if (!selected || (original.status !== 'idle' && original.status !== 'error')) return;

    const loader = new Image();
    const url = new URL(selected.src, window.location.href);
    if (original.status === 'error') url.searchParams.set('_r', String(Date.now()));
    request.current = loader;
    setOriginal({ status: 'loading' });
    loader.decoding = 'async';
    loader.onload = () => {
      if (request.current === loader) setOriginal({ status: 'loaded', src: url.href });
    };
    loader.onerror = () => {
      if (request.current === loader) setOriginal({ status: 'error' });
    };
    loader.src = url.href;
  }

  function handleTouchStart(event: React.TouchEvent) {
    touchStart.current =
      event.touches.length === 1
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY, time: Date.now() }
        : null;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch || event.touches.length > 0) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (
      Math.abs(dx) < SWIPE_THRESHOLD ||
      Math.abs(dx) <= Math.abs(dy) * SWIPE_RATIO ||
      Date.now() - start.time > SWIPE_MAX_TIME
    )
      return;
    if (dx < 0 && hasNext) onNavigate(currentIndex + 1);
    if (dx > 0 && hasPrevious) onNavigate(currentIndex - 1);
  }

  const duration = reduce ? 100 : 180;
  const originalBusy = original.status === 'loading' || original.status === 'loaded';
  const swap = { direction: frame.direction, reduce };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      aria-label="作品预览"
      transitionDuration={duration}
      slotProps={{
        paper: { className: styles.dialogPaper },
        container: { className: styles.container },
        backdrop: { className: styles.backdrop, transitionDuration: duration },
        transition: { easing: { enter: easeOutCss, exit: easeOutCss } },
      }}
    >
      {image && (
        <>
          <header className={styles.toolbar}>
            <span className={styles.position} aria-live="polite">
              {frame.index + 1} / {images.length}
            </span>
            <div className={styles.actions}>
              {image.thumbnail && (
                <button
                  type="button"
                  className={styles.original}
                  data-status={original.status}
                  onClick={loadOriginal}
                  aria-disabled={originalBusy}
                  aria-live="polite"
                >
                  {original.status === 'loading' ? (
                    <CircularProgress size={16} color="inherit" aria-hidden="true" />
                  ) : original.status === 'loaded' ? (
                    <CheckIcon />
                  ) : original.status === 'error' ? (
                    <RefreshIcon />
                  ) : (
                    <OriginalIcon />
                  )}
                  {labels[original.status]}
                </button>
              )}
              <IconButton
                autoFocus
                onClick={onClose}
                className={styles.iconButton}
                aria-label="关闭"
              >
                <CloseIcon />
              </IconButton>
            </div>
          </header>

          <div
            className={styles.stage}
            onClick={event => {
              if (event.target === event.currentTarget) onClose();
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            <AnimatePresence initial={false} custom={swap}>
              <PhotoSlide
                key={image.id}
                src={original.src ?? image.thumbnail ?? image.src}
                alt={image.alt}
                loading={original.status === 'loading'}
                swap={swap}
              />
            </AnimatePresence>
            {images.length > 1 && (
              <>
                <IconButton
                  className={`${styles.iconButton} ${styles.navPrev}`}
                  aria-label="上一张"
                  aria-disabled={!hasPrevious}
                  onClick={() => {
                    if (hasPrevious) onNavigate(currentIndex - 1);
                  }}
                >
                  <ChevronLeft />
                </IconButton>
                <IconButton
                  className={`${styles.iconButton} ${styles.navNext}`}
                  aria-label="下一张"
                  aria-disabled={!hasNext}
                  onClick={() => {
                    if (hasNext) onNavigate(currentIndex + 1);
                  }}
                >
                  <ChevronRight />
                </IconButton>
              </>
            )}
          </div>

          <footer className={styles.caption}>
            <p className={styles.title}>{image.alt}</p>
            <p className={styles.context}>
              {[image.location?.province, image.location?.city, ...(image.tags ?? [])]
                .filter(Boolean)
                .join(' · ')}
            </p>
            {image.exif && <ExifBar exif={image.exif} />}
          </footer>
        </>
      )}
    </Dialog>
  );
}
