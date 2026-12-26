// src/components/organisms/ProjectsSection.tsx
import React from 'react';
import ProjectCard from '../molecules/ProjectCard';

const projects = [
  {
    imageSrc: '/met.jpg',
    title: 'Virtual Exhibitions',
    description: 'Themed virtual exhibitions built on the public Collection API of The Metropolitan Museum of Art. Each work appears next to its object record, with image zoom and component tests.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Jest'],
    githubLink: 'https://github.com/raqueldebiase/MET',
    link: 'https://github.com/raqueldebiase/MET',
  },
  {
    imageSrc: '/blacksquare.png',
    title: 'Black Square',
    description: 'An online art shop concept with a gallery, artwork pages, search and a cart. It is the second version of an earlier HTML, CSS and JavaScript project, rebuilt with reusable components.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubLink: 'https://github.com/raqueldebiase/blacksquare',
    link: 'https://blacksquare.vercel.app/',
  },
  {
    imageSrc: '/mithrilmap.png',
    title: 'Mithril Map',
    description: 'A tracker for reading Tolkien’s works in order. Readers sign in, mark the chapters they have finished and find their progress saved when they come back. Firebase handles authentication and data.',
    technologies: ['React.js', 'JavaScript', 'CSS', 'Firebase'],
    githubLink: 'https://github.com/raqueldebiase/mithrilmap',
    link: 'https://mithrilmap.netlify.app/', 
  },
  {
    imageSrc: '/superbock.png',
    title: 'Super Bock Group',
    description: 'Website for a Portuguese beverage company, developed with the team at LPM Comunicação. Custom WordPress fields let the client update products and campaigns without a developer.',
    technologies: ['PHP', 'JavaScript', 'CSS', 'WordPress'],
    githubLink: 'https://github.com/raqueldebiase/superbockgroup',
    link: 'https://superbockgroup.com/', 
  },
];

const ProjectsSection: React.FC = () => (
  <section id="projects">
    <h3 className="text-4xl font-thin text-center my-16 md:my-24">Projects.</h3>
    <div className="grid grid-cols-1 gap-24">
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          imageSrc={project.imageSrc}
          title={project.title}
          description={project.description}
          technologies={project.technologies}
          githubLink={project.githubLink}
          link={project.link || undefined} 
        />
      ))}
    </div>
  </section>
);

export default ProjectsSection;
