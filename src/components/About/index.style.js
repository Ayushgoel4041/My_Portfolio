import styled from 'styled-components';

export const AboutContainer = styled.section`
  padding: ${props => props.theme.spacing.section} ${props => props.theme.spacing.sectionX};
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: clamp(2rem, 5vw, 4rem);

  h2 {
    font-size: clamp(1.75rem, 5vw, 3rem);
    font-weight: 700;
    color: ${props => props.theme.colors.text};
  }

  &::after {
    content: '';
    display: block;
    width: clamp(60px, 15vw, 80px);
    height: 4px;
    background: ${props => props.theme.colors.gradient};
    margin: 1rem auto 0;
    border-radius: 2px;
  }
`;

export const TitleHighlight = styled.span`
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const AboutTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
  order: 2;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    order: 2;
  }
`;

export const AboutText = styled.p`
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  line-height: 1.8;
  color: ${props => props.theme.colors.textSecondary};
  word-wrap: break-word;
  overflow-wrap: break-word;
`;

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  max-width: 280px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const StatItem = styled.div`
  text-align: center;
  padding: clamp(1rem, 3vw, 1.5rem);
  background: ${props => props.theme.colors.cardBg};
  border-radius: 15px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  transition: all 0.3s ease;
  backdrop-filter: blur(8px);

  @media (hover: hover) {
    &:hover {
      transform: translateY(-5px);
      border-color: ${props => props.theme.colors.primary};
      box-shadow: ${props => props.theme.shadows.glow};
    }
  }
`;

export const StatNumber = styled.div`
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  font-weight: 700;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`;

export const StatLabel = styled.div`
  font-size: clamp(0.75rem, 2vw, 0.9rem);
  color: ${props => props.theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  order: 1;
  min-width: 0;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    order: 1;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: clamp(220px, 60vw, 400px);
  height: clamp(220px, 60vw, 400px);
  max-width: 100%;
`;

export const GradientBorder = styled.div`
  position: absolute;
  top: -8px;
  left: -8px;
  right: -8px;
  bottom: -8px;
  background: ${props => props.theme.colors.gradient};
  border-radius: 20px;
  z-index: -1;
  animation: rotate 3s linear infinite;

  @keyframes rotate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

export const ProfileImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
`;
