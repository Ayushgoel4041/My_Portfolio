import styled from 'styled-components';

export const EducationContainer = styled.section`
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

export const EducationGrid = styled.div`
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

export const EducationGridItem = styled.div`
  min-height: 100%;
  display: flex;
  min-width: 0;
`;

export const EducationCard = styled.div`
  background: ${props => props.theme.colors.cardBg};
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: 20px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  backdrop-filter: blur(8px);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => props.theme.colors.gradient};
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-8px);
      border-color: ${props => props.theme.colors.primary};
      box-shadow: 0 20px 40px rgba(99, 102, 241, 0.25);

      &::before {
        transform: scaleX(1);
      }
    }
  }
`;

export const EducationIcon = styled.div`
  font-size: clamp(2rem, 6vw, 3rem);
  margin-bottom: 1rem;
  filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.3));
`;

export const EducationPeriod = styled.div`
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
  font-size: clamp(0.75rem, 2vw, 0.9rem);
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const EducationDegree = styled.h3`
  font-size: clamp(1rem, 3vw, 1.3rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.35;
  word-wrap: break-word;
`;

export const EducationInstitution = styled.div`
  color: ${props => props.theme.colors.secondary};
  font-weight: 600;
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  margin-bottom: 1rem;
  word-wrap: break-word;
`;

export const EducationDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.75;
  margin-bottom: 1.25rem;
  font-size: clamp(0.85rem, 2.2vw, 0.95rem);
  flex: 1;
  word-wrap: break-word;
`;

export const EducationGPA = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(99, 102, 241, 0.3);
  margin-top: auto;
  flex-wrap: wrap;
`;

export const GPALabel = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-weight: 500;
  font-size: clamp(0.85rem, 2vw, 0.95rem);
`;

export const GPAValue = styled.span`
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: clamp(0.95rem, 2.5vw, 1.1rem);
`;
