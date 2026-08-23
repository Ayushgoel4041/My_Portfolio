import styled from 'styled-components';

export const ProjectsContainer = styled.section`
  padding: ${props => props.theme.spacing.section} ${props => props.theme.spacing.sectionX};
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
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

export const ProjectsGrid = styled.div`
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

export const ProjectGridItem = styled.div`
  min-height: 100%;
  display: flex;
  min-width: 0;
`;

export const ProjectCard = styled.div`
  background: ${props => props.theme.colors.cardBg};
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  backdrop-filter: blur(8px);

  @media (hover: hover) {
    &:hover {
      transform: translateY(-10px);
      border-color: ${props => props.theme.colors.primary};
      box-shadow: 0 20px 40px rgba(99, 102, 241, 0.25);
    }
  }
`;

export const ProjectImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: clamp(160px, 30vw, 220px);
  flex-shrink: 0;
  overflow: hidden;
`;

export const ProjectImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${ProjectCard}:hover & {
    transform: scale(1.08);
  }
`;

export const ProjectOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${ProjectCard}:hover & {
    opacity: 1;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    opacity: 1;
    background: rgba(15, 23, 42, 0.75);
  }

  @media (hover: none) {
    opacity: 1;
    background: rgba(15, 23, 42, 0.75);
  }
`;

export const ProjectLinks = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
  padding: 0.5rem;
`;

export const ProjectLink = styled.a`
  padding: 0.7rem 1.25rem;
  background: ${props => props.theme.colors.gradient};
  color: white;
  text-decoration: none;
  border-radius: 25px;
  font-weight: 600;
  transition: transform 0.3s ease;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(0.85rem, 2vw, 0.95rem);

  @media (hover: hover) {
    &:hover {
      transform: scale(1.05);
    }
  }
`;

export const ProjectContent = styled.div`
  padding: clamp(1rem, 3vw, 1.5rem);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const ProjectTitle = styled.h3`
  font-size: clamp(1.1rem, 3vw, 1.5rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.3;
  word-wrap: break-word;
`;

export const ProjectDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
  font-size: clamp(0.85rem, 2.2vw, 0.95rem);
  flex: 1;
  word-wrap: break-word;
`;

export const ProjectTech = styled.div`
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
`;
