import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.darkSecondary};
  padding: clamp(2rem, 5vw, 3rem) ${props => props.theme.spacing.sectionX} 1.5rem;
  border-top: 1px solid ${props => props.theme.colors.cardBorder};
  padding-bottom: calc(1.5rem + env(safe-area-inset-bottom));
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

export const FooterLogo = styled.h3`
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: 700;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
`;

export const FooterDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.8;
  max-width: 100%;
  font-size: clamp(0.85rem, 2.5vw, 1rem);
`;

export const FooterLinks = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1rem, 3vw, 2rem);

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const FooterTitle = styled.h4`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: clamp(0.95rem, 2.5vw, 1.1rem);
  margin-bottom: 0.25rem;
`;

export const FooterLinkList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FooterLink = styled.a`
  color: ${props => props.theme.colors.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: clamp(0.85rem, 2.2vw, 0.95rem);
  min-height: 36px;
  display: flex;
  align-items: center;

  @media (hover: hover) {
    &:hover {
      color: ${props => props.theme.colors.primary};
    }
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const SocialLink = styled.a`
  width: clamp(40px, 10vw, 45px);
  height: clamp(40px, 10vw, 45px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 12px;
  font-size: clamp(1.15rem, 3vw, 1.5rem);
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;

  @media (hover: hover) {
    &:hover {
      background: ${props => props.theme.colors.gradient};
      border-color: ${props => props.theme.colors.primary};
      box-shadow: ${props => props.theme.shadows.glow};
      transform: scale(1.1);
    }
  }
`;

export const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1.5rem;
  border-top: 1px solid ${props => props.theme.colors.cardBorder};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
  }
`;

export const Copyright = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: clamp(0.8rem, 2vw, 0.9rem);
`;

export const FooterNote = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: clamp(0.8rem, 2vw, 0.9rem);
`;
