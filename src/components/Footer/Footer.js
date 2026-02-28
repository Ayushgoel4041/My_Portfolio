import React from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: '💻', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Email', icon: '📧', url: 'mailto:john.doe@example.com' },
  ];

  return (
    <S.FooterContainer>
      <S.FooterContent>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <S.FooterLogo>Portfolio</S.FooterLogo>
          <S.FooterDescription>
            Building amazing web experiences with modern technologies.
          </S.FooterDescription>
        </motion.div>

        <S.FooterLinks>
          <S.FooterSection>
            <S.FooterTitle>Quick Links</S.FooterTitle>
            <S.FooterLinkList>
              <S.FooterLink href="#home">Home</S.FooterLink>
              <S.FooterLink href="#about">About</S.FooterLink>
              <S.FooterLink href="#projects">Projects</S.FooterLink>
              <S.FooterLink href="#contact">Contact</S.FooterLink>
            </S.FooterLinkList>
          </S.FooterSection>

          <S.FooterSection>
            <S.FooterTitle>Connect</S.FooterTitle>
            <S.SocialLinks>
              {socialLinks.map((social) => (
                <S.SocialLink
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{social.icon}</span>
                </S.SocialLink>
              ))}
            </S.SocialLinks>
          </S.FooterSection>
        </S.FooterLinks>
      </S.FooterContent>

      <S.FooterBottom>
        <S.Copyright>
          © {currentYear} Portfolio. All rights reserved.
        </S.Copyright>
        <S.FooterNote>
          Built with React & Styled Components
        </S.FooterNote>
      </S.FooterBottom>
    </S.FooterContainer>
  );
};

export default Footer;
