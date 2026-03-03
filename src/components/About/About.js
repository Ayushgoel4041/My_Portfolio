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
              I’m a Software Engineer with experience developing scalable web applications using React.js, React Native, Redux, TypeScript, and Django. I focus on building modular, component-driven systems that are maintainable, high-performing, and business-oriented.
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.AboutText>
              Currently working at INADEV, I design and develop internal platforms used across HR, management, and operations teams. I also build AI-powered features using OpenAI APIs and implement analytics tracking to improve product visibility and decision-making.

              <div>I enjoy solving real-world problems, optimizing performance, and building systems that scale.</div>
              </S.AboutText>
            </motion.div>
            <motion.div variants={itemVariants}>
              <S.StatsContainer>
                {/* <S.StatItem>
                  <S.StatNumber>50+</S.StatNumber>
                  <S.StatLabel>Projects Completed</S.StatLabel>
                </S.StatItem> */}
                <S.StatItem>
                  <S.StatNumber>2+</S.StatNumber>
                  <S.StatLabel>Years Experience</S.StatLabel>
                </S.StatItem>
                {/* <S.StatItem>
                  <S.StatNumber>30+</S.StatNumber>
                  <S.StatLabel>Happy Clients</S.StatLabel>
                </S.StatItem> */}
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
