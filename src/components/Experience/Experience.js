import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const experiences = [
  {
    id: 1,
    title: 'Software Development Engineer — Frontend & AI Features',
    company: 'CBSL Group (VedX.ai)',
    period: 'June 2026 – Present',
    location: 'Gurugram, India',
    description: [
      'Building frontend and AI-powered features for e-Nyay, a paperless digital court platform (React.js, Redux, TypeScript) used by Judges, Advocates, Court Staff, and Administrators to manage case records end-to-end.',
      'Designing and shipping a document intelligence module (summarization, OCR, auto-tagging) with a React front end consuming GPT-powered APIs, cutting manual case-record review time by 50%.',
      'Built the React UI for a conversational assistant (RAG over case records) so advocates and court staff can query case status, retrieve documents, and navigate workflows in natural language — cutting manual lookup time and dependency on court staff for routine queries.',
      'Partnered with backend and product to architect request/response pipelines balancing UI responsiveness, latency, and cost.',
      'Automated case-record workflows using n8n, streamlining manual processing and reducing dependency on physical paperwork.',
    ],
    technologies: ['React.js', 'Redux', 'TypeScript', 'React Native', 'JavaScript', 'Python (Django)', 'PostgreSQL', 'MongoDB', 'REST APIs', 'OpenAI GPT APIs'],
  },
  {
    id: 2,
    title: 'Software Engineer',
    company: 'INADEV',
    period: 'Sept 2024 – May 2026',
    location: 'Remote – Noida, India',
    description: [
      'Built and maintained frontend features (React.js, Redux, TypeScript) for an enterprise platform spanning KPI dashboards, CRM appraisal workflows, offer-letter management, and performance-review modules, adopted across HR, operations, and management — integrating OpenAI-powered features where they added value.',
      'Drove a 30% increase in user engagement by implementing GA4, GTM, and Clarity; identified drop-off points and shipped targeted UX improvements from behavioural data.',
      'Cut initial load time by 35% via React code splitting, lazy loading, and MVC-inspired modular architecture.',
      'Reduced feature dev time by 20% by designing a reusable, configurable component and approval-workflow system used across the codebase.',
      'Accelerated delivery using GitHub Copilot and Cursor IDE alongside AI-assisted development practices.',
    ],
    technologies: ['React.js', 'Redux', 'TypeScript', 'React Native', 'JavaScript', 'MongoDB', 'REST APIs', 'OpenAI API'],
  },
  {
    id: 3,
    title: 'Frontend Developer — Intern',
    company: 'Shiprocket',
    period: 'Feb 2024 – Aug 2024',
    location: 'Gurgaon, Haryana',
    description: [
      'Shipped 5+ production features for a seller logistics platform using React.js, TypeScript, and Redux — shipment booking, wallet recharge, file upload, and support management.',
      'Cut feature delivery time by 15% by introducing reusable component patterns that were adopted team-wide.',
    ],
    technologies: ['React.js', 'TypeScript', 'Redux', 'JavaScript'],
  },
  {
    id: 4,
    title: 'Frontend Developer — Intern',
    company: 'DRDO (Defence Research & Development Organisation)',
    period: 'June 2023 – Jan 2024',
    location: 'Delhi, India',
    description: [
      'Built the React.js frontend for a MERN analytics app processing 1,000+ daily records, delivering real-time dashboards and live reporting.',
      'Reduced PR review cycles by establishing Git branching standards and clean code conventions adopted by the team.',
    ],
    technologies: ['React.js', 'JavaScript', 'MongoDB', 'Express', 'Node.js'],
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <S.TimelineItem>
              <S.TimelineContent>
                <S.ExperiencePeriod>{exp.period}</S.ExperiencePeriod>
                <S.ExperienceTitle>{exp.title}</S.ExperienceTitle>
                <S.ExperienceCompany>{exp.company}</S.ExperienceCompany>
                {exp.location && <S.ExperienceLocation>{exp.location}</S.ExperienceLocation>}
                <S.ExperienceDescription>
                  {exp.description.map((desc, index) => (
                    <S.DescriptionItem key={index}>
                      {index + 1}. {desc}
                    </S.DescriptionItem>
                  ))}
                </S.ExperienceDescription>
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
