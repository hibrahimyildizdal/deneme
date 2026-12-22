'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/types/cms';

interface Props {
  title: string;
  hint: string;
  projects: ProjectItem[];
}

export function ProjectsLens({ title, hint, projects }: Props) {
  const [hovered, setHovered] = useState<ProjectItem | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCoords({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="projeler" className="projects-section">
      <div className="section-container">
        <div className="projects-header">
          <div>
            <h2 className="section-heading">{title}</h2>
            <p className="projects-hint" style={{ marginTop: '0.85rem' }}>
              {hint}
            </p>
          </div>
          <div className="projects-iris" aria-hidden="true">
            <div className="projects-iris-inner" />
          </div>
        </div>

        <div
          className="projects-list"
          onMouseMove={handleMove}
          onMouseLeave={() => setHovered(null)}
        >
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/projeler/${project.slug}`}
              className="project-row"
              onMouseEnter={() => setHovered(project)}
            >
              <span className="project-index">
                {project.index_label || String(idx + 1).padStart(2, '0')}
              </span>
              <span className="project-title">{project.title}</span>
              <span className="project-summary">{project.summary}</span>
              <span className="project-disciplines">{project.disciplines}</span>
              <span className="project-year">{project.year}</span>
              <span className="project-arrow" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </Link>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'flex-end' }}>
          <a href="#hizmetler" className="btn-ghost">
            Hizmetleri incele <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Floating circular preview lens */}
      <div
        className={`project-lens ${hovered ? 'is-visible' : ''}`}
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
        }}
        aria-hidden="true"
      >
        {hovered?.cover_image_url ? (
          <img src={hovered.cover_image_url} alt={hovered.title} />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background:
                'radial-gradient(circle at 30% 30%, #ffb27a, #ff6a1a 45%, #ff2e7e 80%, #141218)',
            }}
          />
        )}
        {hovered && <span className="project-lens-badge">{hovered.title}</span>}
      </div>
    </section>
  );
}
