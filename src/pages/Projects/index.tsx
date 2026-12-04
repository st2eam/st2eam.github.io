import React, { useState } from 'react';
import IconArrowUpRight from '@tabler/icons-react/icons/IconArrowUpRight';
import IconBrandGithub from '@tabler/icons-react/icons/IconBrandGithub';
import { Button, ButtonLink } from '@/components/motion/button/base';
import styles from './index.module.less';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'ST2EAM 摄影作品集',
    description: '以摄影作品为核心的个人站点，收录旅行、自然与人文影像，也汇集其他个人项目。',
    tags: ['React', 'TypeScript', 'Material UI', 'Less', 'GitHub Pages'],
    github: 'https://github.com/st2eam/st2eam.github.io',
    demo: 'https://st2eam.github.io',
    featured: true,
  },
  {
    id: 'tutorial',
    title: '拾艺',
    description: '输入学习目标，生成带先修要求、练习和参考资料的分阶段路线，并在本地记录学习进度。',
    tags: ['AI', 'PWA', 'React', 'TypeScript'],
    github: 'https://github.com/st2eam/tutorial',
    demo: 'https://st2eam.github.io/tutorial/',
  },
  {
    id: 'beyond-the-calendar',
    title: '日历之外 · Beyond the Calendar',
    description: '把人生的每一天画成格点。可以按日记录照片与心情、标记重要日子，也能离线使用。',
    tags: ['PWA', 'React', 'TypeScript', 'IndexedDB'],
    github: 'https://github.com/st2eam/beyond-the-calendar',
  },
  {
    id: 'tts-tool',
    title: 'TTS 小工具',
    description:
      '用于在 Windows 上导入、管理和导出 Tabletop Simulator 图包，支持 ZIP / RAR 导入及关联资源打包。',
    tags: ['Rust', 'egui', 'Windows', 'Games'],
    github: 'https://github.com/st2eam/tts-tool',
  },
  {
    id: 'image-upscaler',
    title: 'Image Upscaler',
    description: '基于 Real-ESRGAN 的本地图片超分辨率工具，支持批量放大、模型切换和修复前后对比。',
    tags: ['AI', 'Next.js', 'Web Tool'],
    github: 'https://github.com/st2eam/image-upscaler',
  },
  {
    id: 'notes',
    title: "Stream's Notes",
    description: '个人技术学习笔记，记录前端开发、算法和工具使用等方面的知识整理与实践。',
    tags: ['Docsify', 'Markdown', 'GitHub Pages'],
    github: 'https://github.com/st2eam/notes',
    demo: 'https://st2eam.github.io/notes/',
    featured: true,
  },
  {
    id: 'boardgames',
    title: 'The Game Shelf',
    description: '中英双语桌游规则站，提供交互规则、记分器、训练器和部分游戏的联机对局。',
    tags: ['Web', 'Games', 'Next.js'],
    github: 'https://github.com/st2eam/boardgames',
    demo: 'https://st2eam.github.io/boardgames/zh/',
  },
  {
    id: 'crypto',
    title: 'AES 加解密工具',
    description: '支持文本和文件的 AES 加解密，处理在浏览器本地完成。',
    tags: ['Web Tool', 'Security', 'React', 'TypeScript'],
    github: 'https://github.com/st2eam/crypto',
    demo: 'https://st2eam.github.io/crypto/',
  },
  {
    id: 'prompts',
    title: 'Prompt Field',
    description:
      '可检索和复制原文的 AI 技能目录，涵盖图像生成、项目开发与跨端协作，并提供提示词优化器。',
    tags: ['AI', 'Web Tool'],
    github: 'https://github.com/st2eam/prompts',
    demo: 'https://st2eam.github.io/prompts/',
  },
  {
    id: 'tarot',
    title: 'AI Tarot',
    description: '在线塔罗体验，支持多种牌阵、逐张翻牌、流式 AI 解读和牌库浏览。',
    tags: ['AI', 'Interactive'],
    github: 'https://github.com/st2eam/tarot',
    demo: 'https://st2eam.github.io/tarot/',
  },
];

const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));

const Projects: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredProjects = selectedTag
    ? projects.filter(p => p.tags.includes(selectedTag))
    : projects;

  return (
    <div className={styles.projectsPage}>
      <header className={styles.pageHeader}>
        <div className={styles.pageInner}>
          <h1 className={styles.pageTitle}>项目展示</h1>
          <p className={styles.pageDesc}>个人项目与实践作品</p>
        </div>
      </header>

      <div className={`${styles.pageInner} ${styles.content}`}>
        <div className={styles.filters}>
          <div className={styles.filterHeader}>
            <h2 id="project-filters">项目标签</h2>
            <p role="status">{filteredProjects.length} 个项目</p>
          </div>
          <div className={styles.tagFilter} role="group" aria-labelledby="project-filters">
            <Button
              size="sm"
              onClick={() => setSelectedTag(null)}
              aria-pressed={selectedTag === null}
              variant={selectedTag === null ? 'primary' : 'outline'}
              className={styles.filterChip}
            >
              全部
            </Button>
            {allTags.map(tag => (
              <Button
                key={tag}
                size="sm"
                onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                aria-pressed={tag === selectedTag}
                variant={tag === selectedTag ? 'primary' : 'outline'}
                className={styles.filterChip}
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        <ul className={styles.projectGrid} aria-label="项目列表">
          {filteredProjects.map(project => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className={styles.projectCard} data-featured={project.featured || undefined}>
    <h2 className={styles.projectTitle}>{project.title}</h2>
    <p className={styles.projectDesc}>{project.description}</p>
    <ul className={styles.projectTags} aria-label="项目所用技术与分类">
      {project.tags.map(tag => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
    <div className={styles.cardActions}>
      {project.github && (
        <ButtonLink
          size="sm"
          variant="outline"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.projectLink} ${styles.sourceLink}`}
          aria-label={`GitHub 仓库 · ${project.title}`}
        >
          <IconBrandGithub size={16} aria-hidden="true" />
          GitHub 仓库
        </ButtonLink>
      )}
      {project.demo && (
        <ButtonLink
          size="sm"
          variant="ghost"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.projectLink} ${styles.demoLink}`}
          aria-label={`在线预览 ${project.title}`}
        >
          在线预览
          <IconArrowUpRight size={16} aria-hidden="true" />
        </ButtonLink>
      )}
    </div>
  </article>
);

export default Projects;
