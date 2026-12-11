import type { CSSProperties } from 'react';
import type { Project } from '../content';
import styles from './ProjectVisual.module.css';

type ProjectVisualProps = {
  project: Project;
  variant?: 'desktop' | 'mobile';
  number?: number;
};

export default function ProjectVisual({ project, variant = 'desktop' }: ProjectVisualProps) {
  const mobile = variant === 'mobile';
  const dimensions = mobile ? { width: 390, height: 664 } : { width: 1440, height: 960 };
  return (
    <div
      className={`mockup ${styles.stage} ${mobile ? styles.mobile : ''}`}
      style={{ '--project-color': project.accent } as CSSProperties}
    >
      <div className={styles.device}>
        <img
          src={`/projects/${project.slug}-${variant}.webp`}
          alt={`${project.name} homepage on ${mobile ? 'mobile' : 'desktop'}`}
          {...dimensions}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
