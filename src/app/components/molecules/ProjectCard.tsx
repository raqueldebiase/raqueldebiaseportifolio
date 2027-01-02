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
  colors: string;
  fullImage?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ imageSrc, title, description, technologies, githubLink, link, colors, fullImage }) => {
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
        className={`project-card relative tall:sticky top-0 min-h-svh overflow-hidden flex flex-col md:justify-center ${colors}`}
        onFocus={showCard}
      >
        <div className="relative z-10 px-4 md:px-12 pt-12 pb-4 md:py-12 md:w-1/2 lg:w-5/12">
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-thin mb-4 md:mb-8">{title}</h3>
          <p className="mb-4 md:mb-8 text-sm md:text-base lg:text-xl">{description}</p>
          <div className="flex flex-wrap mb-4 md:mb-8">
            {technologies.map((tech, index) => (
              <Tag key={index} tech={tech} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {link && link !== githubLink && <Button href={link} className="border border-white">Visit website</Button>}
            <Button href={githubLink} className="border border-white">View on GitHub</Button>
          </div>
        </div>

        <div className={`project-image relative grow min-h-48 md:absolute md:-top-1 md:bottom-0 md:right-0 ${fullImage ? 'project-image-full md:w-full' : 'md:w-2/3'}`}>
          <Image
            src={imageSrc}
            alt={`${title} website`}
            fill
            sizes={`(min-width: 768px) ${fullImage ? 100 : 67}vw, 100vw`}
            className={`object-cover ${fullImage ? 'object-[40%_75%]' : 'md:object-[75%]'}`}
          />
        </div>
      </article>
      <div className="hidden tall:block h-[110svh]"></div>
    </>
  );
};

export default ProjectCard;
