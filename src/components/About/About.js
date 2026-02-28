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
                I'm a passionate Full Stack Developer with a love for creating
                innovative web applications. With expertise in modern technologies,
                I bring ideas to life through clean code and beautiful design.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.AboutText>
                My journey in web development started with curiosity and has evolved
                into a career focused on building scalable, user-friendly applications.
                I enjoy solving complex problems and turning them into simple,
                elegant solutions.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.StatsContainer>
                <S.StatItem>
                  <S.StatNumber>50+</S.StatNumber>
                  <S.StatLabel>Projects Completed</S.StatLabel>
                </S.StatItem>
                <S.StatItem>
                  <S.StatNumber>3+</S.StatNumber>
                  <S.StatLabel>Years Experience</S.StatLabel>
                </S.StatItem>
                <S.StatItem>
                  <S.StatNumber>30+</S.StatNumber>
                  <S.StatLabel>Happy Clients</S.StatLabel>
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
              <S.ProfileImage src="https://via.placeholder.com/400x400/6366f1/ffffff?text=Profile" alt="Profile" />
            </S.ImageWrapper>
          </S.ImageContainer>
        </motion.div>
      </S.AboutContent>
    </S.AboutContainer>
  );
};

export default About;
