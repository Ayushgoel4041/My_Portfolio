import styled from 'styled-components';

export const EducationContainer = styled.section`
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
  position: relative;

  h2 {
    font-size: 3rem;
    font-weight: 700;
    color: ${props => props.theme.colors.text};

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
      font-size: 2rem;
      margin-bottom: 0.5rem;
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

export const EducationGrid = styled.div`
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

export const EducationGridItem = styled.div`
  min-height: 100%;
  display: flex;
`;

export const EducationCard = styled.div`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 2.5rem;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;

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

  &:hover {
    transform: translateY(-12px) scale(1.02);
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.25);

    &::before {
      transform: scaleX(1);
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 2rem 1.5rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.5rem 1.25rem;
  }
`;

export const EducationIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.3));

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 2.5rem;
  }
`;

export const EducationPeriod = styled.div`
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const EducationDegree = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.3;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1.15rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    font-size: 1.05rem;
  }
`;

export const EducationInstitution = styled.div`
  color: ${props => props.theme.colors.secondary};
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 1rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1rem;
  }
`;

export const EducationDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
  flex: 1;
  min-height: 4.5em;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 0.9rem;
    margin-bottom: 1rem;
    min-height: 4.2em;
  }
`;

export const EducationGPA = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1rem;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(99, 102, 241, 0.3);
  margin-top: auto;
`;

export const GPALabel = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-weight: 500;
`;

export const GPAValue = styled.span`
  color: ${props => props.theme.colors.primary};
  font-weight: 700;
  font-size: 1.1rem;
`;
