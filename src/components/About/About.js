import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <S.AboutContainer id="about">
      <S.SectionTitle>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About <S.TitleHighlight>Me</S.TitleHighlight>
        </motion.h2>
      </S.SectionTitle>

      <S.AboutContent>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <S.AboutTextContainer>
            <motion.div variants={itemVariants}>
              <S.AboutText>
                Frontend Software Engineer with 3+ years building and shipping production React.js applications — component architecture, state management, and performance optimization — across e-governance, HR-tech, and logistics platforms.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.AboutText>
                Delivered measurable gains in load performance (35% faster), user engagement (30%), and delivery speed (20%) through code splitting, reusable component systems, and configurable workflow patterns. Comfortable owning features end-to-end, from REST API integration and state management (Redux) to polished, accessible UI in TypeScript.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.AboutText>
                Track record of introducing reusable patterns and code standards that get adopted team-wide, and collaborating directly with cross-functional and client stakeholders to translate business needs into shipped features.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.StatsContainer>
                <S.StatItem>
                  <S.StatNumber>3+</S.StatNumber>
                  <S.StatLabel>Years Experience</S.StatLabel>
                </S.StatItem>
              </S.StatsContainer>
            </motion.div>
          </S.AboutTextContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <S.ImageContainer>
            <S.ImageWrapper>
              <S.GradientBorder />
              <S.ProfileImage src="/image.png" alt="Profile" />
            </S.ImageWrapper>
          </S.ImageContainer>
        </motion.div>
      </S.AboutContent>
    </S.AboutContainer>
  );
};

export default About;
