import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const education = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science',
    institution: 'ITS Engineering College',
    period: '2020 - 2024',
    description: 'Focused on software engineering, algorithms, and web development. Graduated with honors.',
    gpa: '4.1/5.0',
  },

  {
    id: 2,
    degree: 'High School Diploma',
    institution: 'Delhi Public School',
    period: '2019 - 2020',
    description: 'Graduated with focus on mathematics and science.',
    gpa: '92%',
  },
  {
    id: 3,
    degree: 'Secondary School',
    institution: 'Delhi Public School',
    period: '2017-2018',
    description: 'Focused on all subjects',
    gpa: '94%',
  },
];

const Education = () => {
  return (
    <S.EducationContainer id="education">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My <S.TitleHighlight>Education</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.EducationGrid>
        {education.map((edu, index) => (
          <S.EducationGridItem
            key={edu.id}
            as={motion.div}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <S.EducationCard>
              <S.EducationIcon>🎓</S.EducationIcon>
              <S.EducationPeriod>{edu.period}</S.EducationPeriod>
              <S.EducationDegree>{edu.degree}</S.EducationDegree>
              <S.EducationInstitution>{edu.institution}</S.EducationInstitution>
              <S.EducationDescription>{edu.description}</S.EducationDescription>
              <S.EducationGPA>
                <S.GPALabel>GPA:</S.GPALabel>
                <S.GPAValue>{edu.gpa}</S.GPAValue>
              </S.EducationGPA>
            </S.EducationCard>
          </S.EducationGridItem>
        ))}
      </S.EducationGrid>
    </S.EducationContainer>
  );
};

export default Education;
