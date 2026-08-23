import styled from 'styled-components';

export const ExperienceContainer = styled.section`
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

export const TimelineContainer = styled.div`
  position: relative;
  padding-left: clamp(1rem, 3vw, 2rem);
  max-width: 100%;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${props => props.theme.colors.gradient};
  }
`;

export const TimelineItem = styled.div`
  position: relative;
  margin-bottom: clamp(1.5rem, 4vw, 3rem);
  padding-left: clamp(1.5rem, 4vw, 3rem);
  max-width: 100%;
`;

export const TimelineMarker = styled.div`
  position: absolute;
  left: calc(-1 * clamp(0.65rem, 2vw, 1.5rem) - 6px);
  top: 0.25rem;
  width: clamp(12px, 3vw, 20px);
  height: clamp(12px, 3vw, 20px);
  border-radius: 50%;
  background: ${props => props.theme.colors.gradient};
  border: 3px solid ${props => props.theme.colors.dark};
  box-shadow: ${props => props.theme.shadows.glow};
  flex-shrink: 0;
`;

export const TimelineContent = styled.div`
  background: ${props => props.theme.colors.cardBg};
  padding: ${props => props.theme.spacing.card};
  border-radius: 15px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  transition: all 0.3s ease;
  backdrop-filter: blur(8px);
  max-width: 100%;
  overflow: hidden;
  word-wrap: break-word;

  @media (hover: hover) {
    &:hover {
      transform: translateX(8px);
      border-color: ${props => props.theme.colors.primary};
      box-shadow: ${props => props.theme.shadows.glow};
    }
  }
`;

export const ExperiencePeriod = styled.div`
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
  font-size: clamp(0.75rem, 2vw, 0.9rem);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const ExperienceTitle = styled.h3`
  font-size: clamp(1rem, 3vw, 1.5rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.35;
  word-wrap: break-word;
  overflow-wrap: break-word;
`;

export const ExperienceCompany = styled.div`
  color: ${props => props.theme.colors.secondary};
  font-weight: 600;
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  margin-bottom: 0.25rem;
  word-wrap: break-word;
`;

export const ExperienceLocation = styled.div`
  color: ${props => props.theme.colors.textSecondary};
  font-weight: 500;
  font-size: clamp(0.8rem, 2vw, 0.95rem);
  margin-bottom: 1rem;
`;

export const ExperienceDescription = styled.div`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.75;
  margin-bottom: 1.25rem;
  font-size: clamp(0.85rem, 2.2vw, 1rem);
`;

export const DescriptionItem = styled.div`
  margin-bottom: 0.6rem;
  padding-left: 0.25rem;
  word-wrap: break-word;
  overflow-wrap: break-word;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const TechTag = styled.span`
  padding: 0.35rem 0.7rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  font-size: clamp(0.7rem, 2vw, 0.85rem);
  color: ${props => props.theme.colors.primary};
  font-weight: 500;
  word-break: break-word;
  line-height: 1.3;
`;
