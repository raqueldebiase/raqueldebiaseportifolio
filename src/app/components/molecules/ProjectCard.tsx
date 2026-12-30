'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Button from '../atoms/Button';
import Tag from '../atoms/Tag';

interface ProjectCardProps {
  imageSrc: string;
  title: string;
  description: React.ReactNode;
  technologies: string[];
  githubLink: string;
  link?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ imageSrc, title, description, technologies, githubLink, link }) => {
  const startRef = useRef<HTMLDivElement>(null);

  const showCard = (event: React.FocusEvent) => {
    if (event.target.matches(':focus-visible')) {
      startRef.current?.scrollIntoView();
    }
  };

  return (
    <>
      <div ref={startRef}></div>
      <article
        className="project-card relative tall:sticky top-0 min-h-svh overflow-hidden bg-primary text-white flex flex-col justify-end"
        onFocus={showCard}
      >
        <div className="project-image absolute inset-x-0 -top-1 h-3/5 md:h-full">
          <Image
            src={imageSrc}
            alt={`${title} website`}
            fill
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="project-text relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 px-4 md:px-12 pb-8 md:pb-12 md:items-end">
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-thin">{title}</h3>
          <div>
            <p className="mb-4 text-sm lg:text-lg">{description}</p>
            <div className="flex flex-wrap mb-4">
              {technologies.map((tech, index) => (
                <Tag key={index} tech={tech} />
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {link && link !== githubLink && <Button href={link} className="border border-white">Visit website</Button>}
              <Button href={githubLink} className="border border-white">View on GitHub</Button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

export default ProjectCard;
