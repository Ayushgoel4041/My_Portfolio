import styled from 'styled-components';

export const SkillsContainer = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 4rem 1.25rem;
    min-height: auto;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 3rem 1rem;
  }
`;

export const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: 4rem;

  h2 {
    font-size: 3rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
      font-size: 2rem;
    }

    @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
      font-size: 1.75rem;
    }
  }

  &::after {
    content: '';
    display: block;
    width: 80px;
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
  gap: 2rem;
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

export const SkillCategoryCard = styled.div`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 2rem;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-8px) scale(1.02);
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.2);
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 1.5rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.25rem;
  }
`;

export const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1.5rem;
  text-align: center;
  background: ${props => props.theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const SkillItem = styled.div`
  width: 100%;
`;

export const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

export const SkillName = styled.span`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: 0.95rem;
`;

export const SkillPercentage = styled.span`
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: 0.9rem;
`;

export const SkillBarContainer = styled.div`
  width: 100%;
  height: 8px;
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
