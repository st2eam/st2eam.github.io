import React, { useState } from 'react';
import IconArrowUpRight from '@tabler/icons-react/icons/IconArrowUpRight';
import IconBrandGithub from '@tabler/icons-react/icons/IconBrandGithub';
import { Button, ButtonLink } from '@/components/motion/button/base';
import projectActivity from '@/config/project-activity.json';
import projectCatalog from '@/config/projects.json';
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

const projects: Project[] = projectCatalog;

const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));
const activity: Partial<Record<string, { commits: number; lastCommitAt: string | null }>> =
  projectActivity.byProject;
const activityDate = new Intl.DateTimeFormat('zh-CN', {
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Shanghai',
}).format(new Date(projectActivity.syncedAt));

const sortedProjects = [...projects].sort((left, right) => {
  const a = activity[left.id];
  const b = activity[right.id];
  return (
    (b?.commits ?? -1) - (a?.commits ?? -1) ||
    (b?.lastCommitAt ?? '').localeCompare(a?.lastCommitAt ?? '')
  );
});

const Projects: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredProjects = selectedTag
    ? sortedProjects.filter(p => p.tags.includes(selectedTag))
    : sortedProjects;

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
          <p className={styles.sortInfo}>
            按近 {projectActivity.windowDays} 天 GitHub 提交数排序 · 数据更新于{' '}
            <time dateTime={projectActivity.syncedAt}>{activityDate}</time>
          </p>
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
