import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const experiences = [
  {
    id: 1,
    title: 'Software Engineer',
    company: 'INADEV',
    period: 'May 2024 – Present',
    description: ['Designed and developed a company-wide internal platform including KPI dashboards, CRM workflows, offer letter management, and performance review modules.',

      'Improved frontend performance using React code splitting and lazy loading (reduced load time by 35%).',
      
      'Built reusable, modular React components for scalable architecture.',
      
    '  Implemented analytics tracking using Google Analytics & GTM.',
      
      'Integrated Sentry and New Relic for real-time monitoring and debugging.',
      
   '   Developed AI-powered features using OpenAI APIs with effective prompt engineering.',
      
      'Authored API and system workflow documentation.'],
    technologies: ["React.js", "Redux", "TypeScript", "React Native", "JavaScript", "Python", "Django", "MongoDB", 'REST APIs'],
  },
  {
    id: 2,
    title: 'Frontend Developer Intern',
    company: 'Shiprocket',
    period: 'Dec 2023 – March 2024',
    description: ['Built seller-facing logistics modules including shipment booking and wallet recharge workflows.',

     ' Developed production-ready features using React, TypeScript, and Redux.',
      
     ' Worked closely with backend and QA teams in Agile sprints. ',
      'Delivered 5+ features within sprint timelines.'],
    technologies: ['React', "TypeScript" , 'Redux' , 'JavaScript', 'CSS', 'HTML'],
  },
  {
    id: 3,
    title: 'Frontend Developer Intern',
    company: 'DRDO',
    period: 'June 2023 – Oct 2023',
    description: ['Developed frontend for a MERN-based analytics platform handling 1000+ daily records.',
     ' Built real-time dashboards and reporting interfaces.',
      'Followed clean coding practices and Git-based version control.'],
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
                <S.ExperienceDescription>
                  {exp.description.map((desc, index) => (
    <div key={index}>
      {index + 1}.  {desc}
    </div>))}</S.ExperienceDescription>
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
