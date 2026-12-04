import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';
import IconBrandGithub from '@tabler/icons-react/icons/IconBrandGithub';
import IconDice5 from '@tabler/icons-react/icons/IconDice5';
import IconMail from '@tabler/icons-react/icons/IconMail';
import { useReducedMotion } from 'motion/react';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import Camera from '@mui/icons-material/Camera';
import Palette from '@mui/icons-material/Palette';
import Code from '@mui/icons-material/Code';
import CameraAlt from '@mui/icons-material/CameraAlt';
import ScrollReveal from '@/components/ScrollReveal';
import { AnimatedNumber } from '@/components/motion/animated-number';
import { ActionSwapBlurButton } from '@/components/motion/action-swap-blur';
import { ButtonLink } from '@/components/motion/button/base';
import { photos as realPhotos } from '@/config/photos';
import styles from './index.module.less';

const skills = [
  { name: '摄影构图', icon: <PhotoCamera />, level: 80 },
  { name: '后期处理', icon: <Palette />, level: 65 },
  { name: '应用开发', icon: <Code />, level: 88 },
  { name: '桌游运营', icon: <Camera />, level: 76 },
];

const equipment = [
  'Sony A7C2',
  'Tamron 28-200mm f/2.8-5.6',
  'Sony FE 55mm f/1.8',
  'Adobe Lightroom',
  'Adobe Photoshop',
];

const email = '379403404@qq.com';
const socialButtonProps = { className: styles.socialBtn, disableRipple: true };
const socialIconProps = { size: 22, stroke: 1.7, 'aria-hidden': true };
const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    title: 'GitHub · @st2eam',
    href: 'https://github.com/st2eam',
    action: '打开 GitHub',
    Icon: IconBrandGithub,
  },
  {
    id: 'boardgames',
    label: 'The Game Shelf 桌游站',
    title: 'The Game Shelf',
    href: 'https://st2eam.github.io/boardgames/zh/',
    action: '打开桌游站',
    Icon: IconDice5,
  },
  {
    id: 'email',
    label: '邮箱',
    title: email,
    href: `mailto:${email}`,
    action: '发送邮件',
    Icon: IconMail,
  },
] as const;
const copyLabels = [
  { id: 'ready', label: '复制邮箱' },
  { id: 'copying', label: '复制中…' },
  { id: 'copied', label: '已复制' },
  { id: 'failed', label: '重试复制' },
];

const photoCount = realPhotos.length;
const uniqueCameras = new Set(realPhotos.map(p => p.exif?.model).filter(Boolean)).size;
const uniqueLenses = new Set(realPhotos.map(p => p.exif?.lens).filter(Boolean)).size;

const stats = [
  { label: 'Photos', value: photoCount, suffix: '' },
  { label: 'Cameras', value: uniqueCameras, suffix: '' },
  { label: 'Lenses', value: uniqueLenses, suffix: '' },
  { label: 'Years', value: 5, suffix: '+' },
];

const About: React.FC = () => {
  const [{ entry, anchor }, setSocialPopover] = useState<{
    entry: (typeof socialLinks)[number];
    anchor: HTMLButtonElement | null;
  }>({ entry: socialLinks[0], anchor: null });
  const [copyStatus, setCopyStatus] = useState('ready');
  const reduceMotion = useReducedMotion();
  const isEmail = entry.id === 'email';

  const copyEmail = async () => {
    if (copyStatus === 'copying') return;
    setCopyStatus('copying');
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  };

  return (
    <Box className={styles.aboutPage}>
      {/* ── Header ── */}
      <Box className={styles.header}>
        <Container maxWidth="md">
          <ScrollReveal>
            <Box className={styles.profileWrap}>
              <Box className={styles.logoMark}>
                <CameraAlt className={styles.logoIcon} />
              </Box>
              <Typography variant="h3" component="h1" className={styles.name}>
                ST2EAM
              </Typography>
              <Typography className={styles.tagline}>
                AI · 摄影师 · 视觉艺术家 · 桌游店老板
              </Typography>
              <Typography className={styles.slogan}>雨涧听溪，山野春行</Typography>
              <Box className={styles.socialRow}>
                {socialLinks.map(link => {
                  const expanded = Boolean(anchor) && entry.id === link.id;
                  return (
                    <IconButton
                      key={link.id}
                      {...socialButtonProps}
                      aria-label={link.label}
                      aria-haspopup="dialog"
                      aria-expanded={expanded}
                      aria-controls={expanded ? 'about-social-popover' : undefined}
                      onClick={event => {
                        setSocialPopover({ entry: link, anchor: event.currentTarget });
                        if (link.id === 'email' && copyStatus !== 'copying') setCopyStatus('ready');
                      }}
                    >
                      <link.Icon {...socialIconProps} />
                    </IconButton>
                  );
                })}
              </Box>
              <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setSocialPopover(current => ({ ...current, anchor: null }))}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                transitionDuration={reduceMotion ? 0 : 'auto'}
                slotProps={{
                  paper: {
                    id: 'about-social-popover',
                    role: 'dialog',
                    'aria-modal': true,
                    'aria-label': entry.label,
                    sx: { mt: 1, borderRadius: '4px' },
                  },
                }}
              >
                <Box className={styles.contact}>
                  <p className={styles.contactTitle}>{entry.title}</p>
                  <Box className={styles.contactActions}>
                    <ButtonLink
                      href={entry.href}
                      target={isEmail ? undefined : '_blank'}
                      rel={isEmail ? undefined : 'noopener noreferrer'}
                      size="sm"
                      variant="outline"
                      className={styles.contactAction}
                    >
                      {entry.action}
                    </ButtonLink>
                    {isEmail && (
                      <ActionSwapBlurButton
                        items={copyLabels}
                        value={copyStatus}
                        cycle={false}
                        size="sm"
                        variant="outline"
                        aria-disabled={copyStatus === 'copying'}
                        className={styles.contactAction}
                        onClick={copyEmail}
                      />
                    )}
                  </Box>
                  {isEmail && (
                    <span role="status" className={styles.copyStatus}>
                      {copyStatus === 'copied' && '邮箱地址已复制。'}
                      {copyStatus === 'failed' && '无法复制，请手动选择上方邮箱地址。'}
                    </span>
                  )}
                </Box>
              </Popover>
            </Box>
          </ScrollReveal>

          <ScrollReveal delay={140}>
            <Box className={styles.statsGrid}>
              {stats.map((s, i) => (
                <Box
                  key={s.label}
                  className={styles.statCell}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <Typography className={styles.statValue}>
                    {reduceMotion || s.label === 'Years' ? (
                      s.value
                    ) : (
                      <>
                        <span className="sr-only">{s.value}</span>
                        <span aria-hidden="true">
                          <AnimatedNumber value={s.value} duration={0.6} />
                        </span>
                      </>
                    )}
                    <span className={styles.statSuffix}>{s.suffix}</span>
                  </Typography>
                  <Typography className={styles.statLabel}>{s.label}</Typography>
                </Box>
              ))}
            </Box>
          </ScrollReveal>
        </Container>
      </Box>

      {/* ── Content ── */}
      <Container maxWidth="lg" className={styles.content}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 7 }}>
            <ScrollReveal>
              <Card className={styles.glassCard}>
                <CardContent className={styles.cardInner}>
                  <Typography className={styles.cardLabel}>About</Typography>
                  <Typography variant="h5" className={styles.cardTitle}>
                    关于我
                  </Typography>
                  <Typography className={styles.bodyText}>
                    你好，我是 Stream。
                    背着相机穿行山野是我的日常：在雨后山涧等溪声漫过石滩，在春日田埂任风擦过镜头。
                    我从不把摄影当作刻意的创作，它更像行走路上，与光影偶然相撞的细碎惊喜。
                  </Typography>
                  <Typography className={styles.bodyText}>
                    我着迷于自然与人文交织的瞬间 —— 山谷晨雾、老街落雨、黄昏时层叠晕染的远山。
                    每一次快门落下，都是为了接住那些安静却有重量的时刻。
                  </Typography>
                  <Typography className={styles.bodyText}>
                    镜头之外，我经营着一家
                    <a
                      href="https://st2eam.github.io/boardgames/zh/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      桌游店
                    </a>
                    。推演规则、拆封新盒、把喜欢的游戏分享给同好。
                    无论是取景器里的光影，还是牌桌上的回合，于我都是同一件事：认真沉浸于每一个「在场」的当下。
                  </Typography>
                </CardContent>
              </Card>
            </ScrollReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <ScrollReveal delay={100}>
              <Card className={styles.glassCard}>
                <CardContent className={styles.cardInner}>
                  <Typography className={styles.cardLabel}>Skills</Typography>
                  <Typography variant="h6" className={styles.cardTitle}>
                    技能专长
                  </Typography>
                  <List disablePadding>
                    {skills.map((skill, i) => (
                      <ListItem key={i} disableGutters className={styles.skillRow}>
                        <ListItemIcon className={styles.skillIcon}>{skill.icon}</ListItemIcon>
                        <ListItemText
                          primary={skill.name}
                          slotProps={{ primary: { className: styles.skillName } }}
                          secondary={
                            <Box className={styles.barTrack}>
                              <Box
                                className={styles.barFill}
                                style={{ width: `${skill.level}%` }}
                              />
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </ScrollReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ScrollReveal delay={80}>
              <Card className={styles.glassCard}>
                <CardContent className={styles.cardInner}>
                  <Typography className={styles.cardLabel}>Equipment</Typography>
                  <Typography variant="h6" className={styles.cardTitle}>
                    器材与工具
                  </Typography>
                  <Box className={styles.chipWrap}>
                    {equipment.map((item, i) => (
                      <Chip key={i} label={item} variant="outlined" className={styles.eqChip} />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </ScrollReveal>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ScrollReveal delay={160}>
              <Card className={styles.glassCard}>
                <CardContent className={styles.cardInner}>
                  <Typography className={styles.cardLabel}>Philosophy</Typography>
                  <Typography variant="h6" className={styles.cardTitle}>
                    创作理念
                  </Typography>
                  <Typography className={styles.quote}>
                    "雨涧听溪，山野春行——最好的照片，往往诞生在脚步慢下来的地方。"
                  </Typography>
                  <Divider className={styles.divider} />
                  <Typography className={styles.bodyText}>
                    我相信摄影的本质是一种在场：在山间、在雨中、在季节更替的缝隙里，
                    安静地感受，然后按下快门。不追求完美的构图，只忠于那一刻真实的触动。
                    希望这些画面，也能让你听见风声、闻到大自然的气息。
                  </Typography>
                </CardContent>
              </Card>
            </ScrollReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
