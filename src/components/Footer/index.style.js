import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 3rem 2rem 1.5rem;
  border-top: 1px solid rgba(99, 102, 241, 0.2);
  padding-bottom: calc(1.5rem + env(safe-area-inset-bottom));

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 2rem 1.25rem 1rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.5rem 1rem 1rem;
  }
`;

export const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const FooterLogo = styled.h3`
  font-size: 1.5rem;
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
  max-width: 300px;
`;

export const FooterLinks = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const FooterTitle = styled.h4`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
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
  font-size: 0.95rem;

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const SocialLink = styled.a`
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 12px;
  font-size: 1.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: ${props => props.theme.colors.gradient};
    border-color: ${props => props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.glow};
    transform: scale(1.2) rotate(5deg);
  }
`;

export const FooterBottom = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 2rem;
  border-top: 1px solid rgba(99, 102, 241, 0.2);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
  }
`;

export const Copyright = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.9rem;
`;

export const FooterNote = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.9rem;
`;
