import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 90 },
      { name: 'React Native', level: 85 },
      { name: 'Redux', level: 85 },
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 85 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'Vue.js', level: 75 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 70 },
      { name: 'Express', level: 68 },
      { name: 'Python', level: 75 },
      { name: 'MongoDB', level: 75 },
      { name: 'SQL', level: 75 },
      { name: 'PostgreSQL', level: 60 },
      { name: 'REST APIs', level: 70 },
    ],
  },
  {
    category: 'Tools & Others',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 80 },
      { name: 'CI/CD', level: 75 },
      { name: 'Firebase', level: 85 },
      { name: 'GitHub Copilot,', level: 95 },
      { name: 'Cursor IDE', level: 95 },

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
