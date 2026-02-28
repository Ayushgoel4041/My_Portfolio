import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const experiences = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    period: '2022 - Present',
    description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.',
    technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Digital Solutions Ltd.',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple client projects. Collaborated with cross-functional teams to deliver high-quality software solutions.',
    technologies: ['React', 'Express', 'PostgreSQL', 'Docker'],
  },
  {
    id: 3,
    title: 'Frontend Developer',
    company: 'Web Creations',
    period: '2019 - 2020',
    description: 'Created responsive and interactive user interfaces. Worked closely with designers to implement pixel-perfect designs.',
    technologies: ['React', 'JavaScript', 'CSS', 'HTML'],
  },
];

const Experience = () => {
  return (
    <S.ExperienceContainer id="experience">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My <S.TitleHighlight>Experience</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.TimelineContainer>
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <S.TimelineItem>
              <S.TimelineContent>
                <S.ExperiencePeriod>{exp.period}</S.ExperiencePeriod>
                <S.ExperienceTitle>{exp.title}</S.ExperienceTitle>
                <S.ExperienceCompany>{exp.company}</S.ExperienceCompany>
                <S.ExperienceDescription>{exp.description}</S.ExperienceDescription>
                <S.TechStack>
                  {exp.technologies.map((tech) => (
                    <S.TechTag key={tech}>{tech}</S.TechTag>
                  ))}
                </S.TechStack>
              </S.TimelineContent>
              <S.TimelineMarker />
            </S.TimelineItem>
          </motion.div>
        ))}
      </S.TimelineContainer>
    </S.ExperienceContainer>
  );
};

export default Experience;
