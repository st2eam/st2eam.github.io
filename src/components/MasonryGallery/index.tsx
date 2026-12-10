import React, { useState, useRef, useCallback, useMemo } from 'react';
import Masonry from '@mui/lab/Masonry';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import TagIcon from '@mui/icons-material/LocalOffer';
import { PhotoConfig } from '@/config/photos';
import PhotoLightbox from '@/components/PhotoLightbox';
import styles from './index.module.less';

interface MasonryGalleryProps {
  images: PhotoConfig[];
  loading?: boolean;
}

const MAX_RETRY = 2;
const MASONRY_COLUMNS = { xs: 1, sm: 2, md: 3, lg: 4 };
const MASONRY_SPACING = 2;
const SKELETON_HEIGHTS = [280, 340, 260, 380, 300, 320, 350, 290];
const SKELETON_SX = { borderRadius: '16px' };

interface AutoImageProps {
  image: PhotoConfig;
  onSelect: (img: PhotoConfig) => void;
}

const AutoImage = React.memo<AutoImageProps>(({ image, onSelect }) => {
  // 固定宽高比，避免图片 onLoad 改高度导致 Masonry 整列重排闪动
  const ratio = image.width && image.height ? image.width / image.height : 3 / 4;
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const retryCount = useRef(0);
  const imgRef = useRef<HTMLImageElement>(null);

  const previewSrc = image.thumbnail || image.src;

  const handleError = () => {
    if (retryCount.current < MAX_RETRY) {
      retryCount.current += 1;
      const el = imgRef.current;
      if (el) {
        const sep = previewSrc.includes('?') ? '&' : '?';
        el.src = `${previewSrc}${sep}_r=${retryCount.current}`;
      }
    } else {
      setErrored(true);
      setLoaded(true);
    }
  };

  const handleSelect = useCallback(() => onSelect(image), [onSelect, image]);

  const wrapStyle = useMemo(() => ({ aspectRatio: `${ratio}` }), [ratio]);

  return (
    <Box className={styles.cardOuter}>
      <Box
        component="button"
        type="button"
        className={styles.cardButton}
        onClick={handleSelect}
        aria-label={`查看作品：${image.alt}`}
        aria-haspopup="dialog"
      >
        <Box component="span" className={styles.card}>
          <Box component="span" className={styles.imgWrap} style={wrapStyle}>
            {errored ? (
              <Box component="span" className={styles.imgError}>
                <Typography variant="caption" color="textSecondary">
                  加载失败
                </Typography>
              </Box>
            ) : (
              <img
                ref={imgRef}
                src={previewSrc}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className={`${styles.img} ${loaded ? styles.imgLoaded : ''}`}
                onLoad={() => setLoaded(true)}
                onError={handleError}
              />
            )}
            {!loaded && !errored && (
              <Skeleton variant="rectangular" className={styles.imgSkeleton} animation="wave" />
            )}
          </Box>
          <Box component="span" className={styles.caption}>
            <Typography component="span" className={styles.imgTitle}>
              {image.alt}
            </Typography>
            {image.tags && image.tags.length > 0 && (
              <Typography component="span" className={styles.imgCat}>
                <TagIcon sx={{ fontSize: 13, mr: 0.5 }} />
                {image.tags.join(' · ')}
              </Typography>
            )}
            {image.location && (
              <Typography component="span" className={styles.imgLocation}>
                <LocationOnIcon sx={{ fontSize: 14, mr: 0.5 }} />
                {[image.location.province, image.location.city].filter(Boolean).join(' · ')}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
});

const MasonryGallery: React.FC<MasonryGalleryProps> = ({ images, loading = false }) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const handleSelect = useCallback(
    (img: PhotoConfig) => {
      const idx = images.findIndex(i => i.id === img.id);
      setSelectedIndex(idx);
    },
    [images]
  );
  const handleClose = useCallback(() => setSelectedIndex(-1), []);
  const handleNavigate = useCallback((index: number) => setSelectedIndex(index), []);

  if (loading) {
    return (
      <Box className={styles.gallery}>
        <Masonry columns={MASONRY_COLUMNS} spacing={MASONRY_SPACING}>
          {SKELETON_HEIGHTS.map((h, i) => (
            <Card key={`sk-${i}`} className={styles.skeletonCard}>
              <Skeleton variant="rectangular" height={h} animation="wave" sx={SKELETON_SX} />
            </Card>
          ))}
        </Masonry>
      </Box>
    );
  }

  return (
    <Box className={styles.gallery}>
      <Masonry columns={MASONRY_COLUMNS} spacing={MASONRY_SPACING}>
        {images.map(img => (
          <AutoImage key={img.id} image={img} onSelect={handleSelect} />
        ))}
      </Masonry>

      <PhotoLightbox
        images={images}
        currentIndex={selectedIndex}
        onNavigate={handleNavigate}
        onClose={handleClose}
      />
    </Box>
  );
};

export default MasonryGallery;
