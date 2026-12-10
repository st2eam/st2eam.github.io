import React, { useMemo, useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import ViewQuilt from '@mui/icons-material/ViewQuilt';
import Timeline from '@mui/icons-material/Timeline';
import ArrowForward from '@mui/icons-material/ArrowForward';
import MasonryGallery from '@/components/MasonryGallery';
import TimelineGallery from '@/components/TimelineGallery';
import { Button as MotionButton } from '@/components/motion/button/base';
import { TextReveal } from '@/components/motion/text-reveal';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { easeOutCss, instant, tabsSpring } from '@/styles/motion';
import { photos as realPhotos, contentTags, locationTags } from '@/config/photos';
import { quotes } from '@/config/quotes';
import { sortPhotosByDateDesc } from '@/utils/sortPhotosByDate';
import styles from './index.module.less';

const heroCandidates = realPhotos.filter(photo => photo.tags?.includes('风光'));
const heroPool = heroCandidates.length > 0 ? heroCandidates : realPhotos;
// 每次打开页面分别随机选择封面和摘抄，在本次浏览中保持稳定。
const heroPhoto =
  heroPool.length > 0 ? heroPool[Math.floor(Math.random() * heroPool.length)] : undefined;
const heroPhotoDetails = [
  heroPhoto?.location?.city || heroPhoto?.location?.province,
  heroPhoto?.exif?.date,
]
  .filter(Boolean)
  .join(' · ');
const heroQuote = quotes.length > 0 ? quotes[Math.floor(Math.random() * quotes.length)] : undefined;
type ViewMode = 'masonry' | 'timeline';
const views = [
  { value: 'masonry', label: '瀑布流', Icon: ViewQuilt },
  { value: 'timeline', label: '时间轴', Icon: Timeline },
] as const;

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedLocation, setSelectedLocation] = useState('全部');
  const [viewMode, setViewMode] = useState<ViewMode>('masonry');
  const [quoteExplanationOpen, setQuoteExplanationOpen] = useState(false);
  const reduce = useReducedMotion();
  const photos = useMemo(() => sortPhotosByDateDesc(realPhotos), []);
  const filteredPhotos = photos.filter(photo => {
    if (selectedCategory !== '全部' && !photo.tags?.includes(selectedCategory)) return false;
    if (
      selectedLocation !== '全部' &&
      photo.location?.city !== selectedLocation &&
      photo.location?.province !== selectedLocation
    )
      return false;
    return true;
  });
  const scrollToGallery = () => {
    document.getElementById('gallery-title')?.focus({ preventScroll: true });
    document.getElementById('gallery')?.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
  };

  return (
    <Box className={styles.homePage}>
      <Box component="section" className={styles.hero} aria-labelledby="hero-title">
        <Container maxWidth="xl" className={styles.heroInner}>
          <Box className={styles.heroBody}>
            <Box className={styles.heroCopy}>
              <h1 id="hero-title" aria-label="雨涧听溪，山野春行" className={styles.heroTitle}>
                <span>雨涧听溪，</span>
                {reduce ? (
                  <em>山野春行</em>
                ) : (
                  <TextReveal
                    as="em"
                    text="山野春行"
                    split="char"
                    stagger={0.035}
                    blur={2}
                    yOffset={8}
                  />
                )}
              </h1>
              <MotionButton onClick={scrollToGallery} className={styles.heroCta} variant="outline">
                进入作品集
                <ArrowForward aria-hidden="true" fontSize="small" />
              </MotionButton>
            </Box>
            {heroQuote && (
              <figure className={styles.heroQuote} aria-label="句子摘抄">
                <blockquote className={styles.quoteText}>
                  {heroQuote.explanation ? (
                    <ClickAwayListener onClickAway={() => setQuoteExplanationOpen(false)}>
                      <Tooltip
                        title={
                          <>
                            {heroQuote.source && (
                              <p className={styles.quoteSource}>
                                {[heroQuote.author, heroQuote.source].filter(Boolean).join(' · ')}
                              </p>
                            )}
                            <p className={styles.quoteExplanation}>{heroQuote.explanation}</p>
                          </>
                        }
                        placement="top"
                        enterDelay={120}
                        arrow
                        describeChild
                        disableTouchListener
                        open={quoteExplanationOpen}
                        onOpen={() => setQuoteExplanationOpen(true)}
                        onClose={() => setQuoteExplanationOpen(false)}
                        slotProps={{
                          tooltip: { className: styles.quoteTooltip },
                          arrow: { className: styles.quoteTooltipArrow },
                          transition: {
                            timeout: reduce ? 0 : { enter: 180, exit: 120 },
                            easing: { enter: easeOutCss, exit: easeOutCss },
                          },
                        }}
                      >
                        <button
                          type="button"
                          className={styles.quoteTrigger}
                          aria-expanded={quoteExplanationOpen}
                          onClick={() => setQuoteExplanationOpen(true)}
                          onBlur={() => setQuoteExplanationOpen(false)}
                        >
                          “{heroQuote.text}”<span className={styles.quoteHint}>释义</span>
                        </button>
                      </Tooltip>
                    </ClickAwayListener>
                  ) : (
                    <p>“{heroQuote.text}”</p>
                  )}
                </blockquote>
                {heroQuote.author && (
                  <figcaption className={styles.quoteAuthor}>——{heroQuote.author}</figcaption>
                )}
              </figure>
            )}
          </Box>
          {heroPhoto && (
            <figure className={styles.heroPhoto}>
              <img
                src={heroPhoto.thumbnail || heroPhoto.src}
                alt={heroPhoto.alt}
                width={heroPhoto.width}
                height={heroPhoto.height}
                fetchPriority="high"
              />
              <figcaption className={styles.heroCaption}>
                <span>{heroPhoto.alt}</span>
                {heroPhotoDetails && <span>{heroPhotoDetails}</span>}
              </figcaption>
            </figure>
          )}
        </Container>
      </Box>

      <Box
        id="gallery"
        component="section"
        className={styles.galleryWrap}
        aria-labelledby="gallery-title"
      >
        <Container maxWidth={false} className={styles.galleryLayout}>
          <Box className={styles.galleryHeader}>
            <h2 id="gallery-title" tabIndex={-1} className={styles.galleryTitle}>
              作品选集
            </h2>
            <Box className={styles.viewToggle} role="group" aria-label="作品视图">
              <LayoutGroup id="archive-view">
                {views.map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setViewMode(value)}
                    className={styles.toggleBtn}
                    aria-pressed={viewMode === value}
                  >
                    {viewMode === value && (
                      <motion.span
                        aria-hidden="true"
                        className={styles.viewIndicator}
                        layoutId="selected"
                        transition={reduce ? instant : tabsSpring}
                      />
                    )}
                    <span className={styles.viewLabel}>
                      <Icon aria-hidden="true" />
                      {label}
                    </span>
                  </button>
                ))}
              </LayoutGroup>
            </Box>
          </Box>

          {viewMode === 'masonry' && (
            <Box className={styles.filterSection}>
              <Box className={styles.categoryRow} role="group" aria-label="作品分类">
                {contentTags.map(category => (
                  <Chip
                    key={category}
                    label={category}
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                    className={styles.filterChip}
                  />
                ))}
              </Box>
              <FormControl size="small" className={styles.locationSelect}>
                <InputLabel id="location-label">地点</InputLabel>
                <Select
                  labelId="location-label"
                  value={selectedLocation}
                  label="地点"
                  onChange={event => setSelectedLocation(event.target.value)}
                  MenuProps={{
                    transitionDuration: reduce ? 0 : { enter: 180, exit: 120 },
                    slotProps: {
                      paper: { className: styles.locationMenu },
                      transition: { easing: { enter: easeOutCss, exit: easeOutCss } },
                    },
                  }}
                >
                  {locationTags.map(location => (
                    <MenuItem key={location} value={location}>
                      {location}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          )}

          {filteredPhotos.length === 0 ? (
            <Box className={styles.emptyState}>
              <Typography component="p">暂时没有符合条件的作品。</Typography>
              <Button
                onClick={() => {
                  setSelectedCategory('全部');
                  setSelectedLocation('全部');
                }}
              >
                清除筛选
              </Button>
            </Box>
          ) : viewMode === 'masonry' ? (
            <MasonryGallery images={filteredPhotos} />
          ) : (
            <TimelineGallery images={filteredPhotos} />
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
