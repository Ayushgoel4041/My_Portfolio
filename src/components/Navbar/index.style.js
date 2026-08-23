import styled from 'styled-components';

export const NavbarContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: ${props => props.scrolled 
    ? 'rgba(15, 23, 42, 0.95)' 
    : 'transparent'};
  backdrop-filter: ${props => props.scrolled ? 'blur(10px)' : 'none'};
  transition: all 0.3s ease;
  padding: 1rem 0;
  padding-top: calc(1rem + env(safe-area-inset-top));
  box-shadow: ${props => props.scrolled 
    ? '0 4px 20px rgba(0, 0, 0, 0.3)' 
    : 'none'};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-top: calc(0.75rem + env(safe-area-inset-top));
  }
`;

export const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.sectionX};
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
`;

export const Logo = styled.div`
  cursor: pointer;
  transition: transform 0.3s ease;
  z-index: 1002;

  @media (hover: hover) {
    &:hover {
      transform: scale(1.05);
    }
  }
`;

export const LogoText = styled.h1`
  font-size: clamp(1.15rem, 3vw, 1.5rem);
  font-weight: 700;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const NavLinks = styled.div`
  display: flex;
  gap: clamp(1rem, 2vw, 2rem);
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${props => props.theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;
  white-space: nowrap;

  @media (hover: hover) {
    &:hover {
      color: ${props => props.theme.colors.primary};
    }

    &:hover::after {
      width: 100%;
    }
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${props => props.theme.colors.gradient};
    transition: width 0.3s ease;
  }
`;

export const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  z-index: 1002;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: flex;
  }
`;

export const Hamburger = styled.div`
  width: 25px;
  height: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;

  span {
    width: 100%;
    height: 3px;
    background: ${props => props.theme.colors.text};
    border-radius: 3px;
    transition: all 0.3s ease;
    transform-origin: center;

    &:nth-child(1) {
      transform: ${props => props.open ? 'rotate(45deg) translateY(8px)' : 'none'};
    }

    &:nth-child(2) {
      opacity: ${props => props.open ? '0' : '1'};
    }

    &:nth-child(3) {
      transform: ${props => props.open ? 'rotate(-45deg) translateY(-8px)' : 'none'};
    }
  }
`;

export const MobileMenuOverlay = styled.div`
  display: none;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 999;
    opacity: ${props => props.open ? '1' : '0'};
    visibility: ${props => props.open ? 'visible' : 'hidden'};
    transition: opacity 0.3s ease, visibility 0.3s ease;
  }
`;

export const MobileMenu = styled.div`
  display: none;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: min(300px, 85vw);
    background: rgba(15, 23, 42, 0.98);
    backdrop-filter: blur(20px);
    padding: calc(5rem + env(safe-area-inset-top)) 1.25rem 2rem;
    padding-bottom: calc(2rem + env(safe-area-inset-bottom));
    gap: 0.25rem;
    transform: ${props => props.open ? 'translateX(0)' : 'translateX(100%)'};
    transition: transform 0.3s ease;
    z-index: 1001;
    border-left: 1px solid ${props => props.theme.colors.cardBorder};
    box-shadow: -10px 0 40px rgba(0, 0, 0, 0.4);
    overflow-y: auto;
  }
`;

export const MobileNavLink = styled.a`
  color: ${props => props.theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  padding: 0.85rem 1rem;
  min-height: 48px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
  border-radius: 8px;

  &:active {
    color: ${props => props.theme.colors.primary};
    border-left-color: ${props => props.theme.colors.primary};
    background: rgba(99, 102, 241, 0.08);
  }
`;
