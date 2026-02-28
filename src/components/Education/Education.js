import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const education = [
  {
    id: 1,
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Technology',
    period: '2016 - 2020',
    description: 'Focused on software engineering, algorithms, and web development. Graduated with honors.',
    gpa: '3.8/4.0',
  },
  {
    id: 2,
    degree: 'Full Stack Web Development Bootcamp',
    institution: 'Tech Academy',
    period: '2019',
    description: 'Intensive 6-month program covering modern web technologies and best practices.',
    gpa: 'Certificate',
  },
  {
    id: 3,
    degree: 'High School Diploma',
    institution: 'Central High School',
    period: '2012 - 2016',
    description: 'Graduated with focus on mathematics and science.',
    gpa: '4.0/4.0',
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
