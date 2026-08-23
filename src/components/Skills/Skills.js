import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const skillCategories = [
  {
    category: 'Languages',
    skills: [
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'React Native', level: 85 },
      { name: 'Redux', level: 90 },
      { name: 'React Router', level: 88 },
      { name: 'Material UI', level: 85 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    category: 'APIs & Architecture',
    skills: [
      { name: 'RESTful APIs', level: 90 },
      { name: 'MVC Architecture', level: 85 },
      { name: 'Component-Driven Architecture', level: 92 },
      { name: 'Modular Architecture', level: 90 },
    ],
  },
  {
    category: 'Performance & Quality',
    skills: [
      { name: 'Code Splitting', level: 90 },
      { name: 'Lazy Loading', level: 90 },
      { name: 'Sentry', level: 85 },
      { name: 'New Relic', level: 80 },
      { name: 'Google Analytics (GA4)', level: 85 },
      { name: 'GTM', level: 85 },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 75 },
      { name: 'MongoDB', level: 80 },
    ],
  },
  {
    category: 'Dev Tools & Platforms',
    skills: [
      { name: 'Git', level: 92 },
      { name: 'GitLab', level: 85 },
      { name: 'Jenkins', level: 75 },
      { name: 'AWS (Basics)', level: 70 },
      { name: 'Agile/Scrum', level: 90 },
      { name: 'GitHub Copilot', level: 90 },
      { name: 'Cursor IDE', level: 90 },
    ],
  },
  {
    category: 'AI / LLM Engineering',
    skills: [
      { name: 'OpenAI GPT APIs', level: 88 },
      { name: 'Prompt Engineering', level: 90 },
      { name: 'RAG', level: 85 },
      { name: 'Vector Search', level: 80 },
      { name: 'Google Gemini API', level: 82 },
      { name: 'n8n Workflow Automation', level: 80 },
    ],
  },
];

const Skills = () => {
  return (
    <S.SkillsContainer id="skills">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My <S.TitleHighlight>Skills</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.SkillsGrid>
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
          >
            <S.SkillCategoryCard>
              <S.CategoryTitle>{category.category}</S.CategoryTitle>
              <S.SkillsList>
                {category.skills.map((skill, index) => (
                  <S.SkillItem key={skill.name}>
                    <S.SkillHeader>
                      <S.SkillName>{skill.name}</S.SkillName>
                      <S.SkillPercentage>{skill.level}%</S.SkillPercentage>
                    </S.SkillHeader>
                    <S.SkillBarContainer>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      >
                        <S.SkillBar level={skill.level} />
                      </motion.div>
                    </S.SkillBarContainer>
                  </S.SkillItem>
                ))}
              </S.SkillsList>
            </S.SkillCategoryCard>
          </motion.div>
        ))}
      </S.SkillsGrid>
    </S.SkillsContainer>
  );
};

export default Skills;
