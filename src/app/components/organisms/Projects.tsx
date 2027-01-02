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
    colors: 'bg-primary text-white',
  },
  {
    imageSrc: '/blacksquare.png',
    title: 'Black Square',
    description: 'An online art shop concept with a gallery, artwork pages, search and a cart. It is the second version of an earlier HTML, CSS and JavaScript project, rebuilt with reusable components.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubLink: 'https://github.com/raqueldebiase/blacksquare',
    link: 'https://blacksquare.vercel.app/',
    colors: 'bg-graphite text-white',
  },
  {
    imageSrc: '/mithrilmap.png',
    title: 'Mithril Map',
    description: 'A tracker for reading Tolkien’s works in order. Readers sign in, mark the chapters they have finished and find their progress saved when they come back. Firebase handles authentication and data.',
    technologies: ['React.js', 'JavaScript', 'CSS', 'Firebase'],
    githubLink: 'https://github.com/raqueldebiase/mithrilmap',
    link: 'https://mithrilmap.netlify.app/', 
    colors: 'bg-paper text-primary',
    imagePosition: 'object-right origin-right md:scale-[1.4]',
  },
];

const ProjectsSection: React.FC = () => (
  <section id="projects">
    <h3 className="text-4xl font-thin text-center my-16 md:my-24">Projects.</h3>
    <div>
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          imageSrc={project.imageSrc}
          title={project.title}
          description={project.description}
          technologies={project.technologies}
          githubLink={project.githubLink}
          link={project.link || undefined} 
          colors={project.colors}
          imagePosition={project.imagePosition}
        />
      ))}
    </div>
  </section>
);

export default ProjectsSection;
