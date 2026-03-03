import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const projects = [
  {
    id: 1,
    title: 'Safe Dating App',
    description: 'A secure and scalable dating platform with intelligent matching and AI-powered interactions.',
    technologies: ['React Native', 'Redux' , 'WebSockets' ,'Firebase' , 'OpenAI APIs'],
    image: 'https://via.placeholder.com/600x400/6366f1/ffffff?text=E-Commerce',
    link: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Gemini Clone (Crypto Dashboard)',
    description: 'A responsive cryptocurrency trading interface built using modular architecture.',
    technologies: ['React', 'JavaScript' , 'Tailwind', 'Firebase', 'Material-UI'],
    image: 'https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Task+App',
    link: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for social media metrics with data visualization and reporting features.',
    technologies: ['React', 'D3.js', 'Express', 'PostgreSQL'],
    image: 'https://via.placeholder.com/600x400/ec4899/ffffff?text=Dashboard',
    link: '#',
    github: '#',
  },
  {
    id: 4,
    title: 'Crown E-Commerce Platform',
    description: 'Full-stack e-commerce platform with:',
    technologies: ['React.js', 'Node.js' ,'Express' , 'Tailwind', 'Chart.js'],
    image: 'https://via.placeholder.com/600x400/6366f1/ffffff?text=Weather',
    link: '#',
    github: '#',
  },
  {
    id: 5,
    title: 'HRMS Platform',
    description: 'Modern blogging platform with markdown support, SEO optimization, and comment system.',
    technologies: ['React.js', 'Tailwind CSS' , 'Python' , 'Django ' , 'PostgreSQL'],
    image: 'https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Blog',
    link: '#',
    github: '#',
  },
  // {
  //   id: 6,
  //   title: 'Fitness Tracker',
  //   description: 'Comprehensive fitness tracking application with workout plans and progress analytics.',
  //   technologies: ['React Native', 'Firebase', 'Chart.js'],
  //   image: 'https://via.placeholder.com/600x400/ec4899/ffffff?text=Fitness',
  //   link: '#',
  //   github: '#',
  // },
];

const Projects = () => {
  return (
    <S.ProjectsContainer id="projects">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured <S.TitleHighlight>Projects</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.ProjectsGrid>
        {projects.map((project, index) => (
          <S.ProjectGridItem
            key={project.id}
            as={motion.div}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <S.ProjectCard>
              <S.ProjectImageContainer>
                {/* <S.ProjectImage src={project.image} alt={project.title} /> */}
                <S.ProjectOverlay>
                  <S.ProjectLinks>
                    {/* <S.ProjectLink href={project.link} target="_blank" rel="noopener noreferrer">
                      🔗 Live
                    </S.ProjectLink>
                    <S.ProjectLink href={project.github} target="_blank" rel="noopener noreferrer">
                      💻 Code
                    </S.ProjectLink> */}
                  </S.ProjectLinks>
                </S.ProjectOverlay>
              </S.ProjectImageContainer>
              <S.ProjectContent>
                <S.ProjectTitle>{project.title}</S.ProjectTitle>
                <S.ProjectDescription>{project.description}</S.ProjectDescription>
                <S.ProjectTech>
                  {project.technologies.map((tech) => (
                    <S.TechTag key={tech}>{tech}</S.TechTag>
                  ))}
                </S.ProjectTech>
              </S.ProjectContent>
            </S.ProjectCard>
          </S.ProjectGridItem>
        ))}
      </S.ProjectsGrid>
    </S.ProjectsContainer>
  );
};

export default Projects;
