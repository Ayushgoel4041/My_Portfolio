import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as S from './index.style';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = ['Home', 'About', 'Experience', 'Projects', 'Education', 'Skills', 'Contact'];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <S.NavbarContainer scrolled={scrolled}>
      <S.NavContent>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <S.Logo onClick={() => scrollToSection('Home')}>
            <S.LogoText>Portfolio</S.LogoText>
          </S.Logo>
        </motion.div>

        <S.NavLinks>
          {navItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <S.NavLink onClick={() => scrollToSection(item)}>{item}</S.NavLink>
            </motion.div>
          ))}
        </S.NavLinks>

        <S.MobileMenuButton
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          <S.Hamburger open={mobileMenuOpen}>
            <span></span>
            <span></span>
            <span></span>
          </S.Hamburger>
        </S.MobileMenuButton>
      </S.NavContent>

      <S.MobileMenuOverlay open={mobileMenuOpen} onClick={() => setMobileMenuOpen(false)} />
      <S.MobileMenu open={mobileMenuOpen}>
        {navItems.map((item) => (
          <S.MobileNavLink key={item} onClick={() => scrollToSection(item)}>
            {item}
          </S.MobileNavLink>
        ))}
      </S.MobileMenu>
    </S.NavbarContainer>
  );
};

export default Navbar;
