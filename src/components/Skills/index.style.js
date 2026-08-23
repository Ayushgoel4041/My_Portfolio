import styled from 'styled-components';

export const SkillsContainer = styled.section`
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

export const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1rem, 3vw, 2rem);
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const SkillCategoryCard = styled.div`
  background: ${props => props.theme.colors.cardBg};
  padding: ${props => props.theme.spacing.card};
  border-radius: 20px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(8px);
  min-width: 0;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-6px);
      border-color: ${props => props.theme.colors.primary};
      box-shadow: 0 16px 32px rgba(99, 102, 241, 0.2);
    }
  }
`;

export const CategoryTitle = styled.h3`
  font-size: clamp(1.1rem, 3vw, 1.5rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1.25rem;
  text-align: center;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.3;
  word-wrap: break-word;
`;

export const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(0.85rem, 2vw, 1.25rem);
`;

export const SkillItem = styled.div`
  width: 100%;
  min-width: 0;
`;

export const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
  margin-bottom: 0.5rem;

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    flex-direction: column;
    gap: 0.15rem;
  }
`;

export const SkillName = styled.span`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: clamp(0.8rem, 2.2vw, 0.95rem);
  line-height: 1.3;
  word-wrap: break-word;
  flex: 1;
  min-width: 0;
`;

export const SkillPercentage = styled.span`
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: clamp(0.75rem, 2vw, 0.9rem);
  flex-shrink: 0;
`;

export const SkillBarContainer = styled.div`
  width: 100%;
  height: 7px;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 10px;
  overflow: hidden;
`;

export const SkillBar = styled.div`
  height: 100%;
  background: ${props => {
    if (props.level >= 85) return props.theme.colors.gradient;
    if (props.level >= 70) return props.theme.colors.gradientSecondary;
    return `linear-gradient(135deg, ${props.theme.colors.secondary} 0%, ${props.theme.colors.accent} 100%)`;
  }};
  border-radius: 10px;
  box-shadow: ${props => props.theme.shadows.glow};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`;
