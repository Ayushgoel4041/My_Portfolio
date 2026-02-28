import styled from 'styled-components';

export const ExperienceContainer = styled.section`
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

export const TimelineContainer = styled.div`
  position: relative;
  padding-left: 2rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${props => props.theme.colors.gradient};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-left: 1.5rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding-left: 1.25rem;
  }
`;

export const TimelineItem = styled.div`
  position: relative;
  margin-bottom: 3rem;
  padding-left: 3rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-left: 2rem;
  }
`;

export const TimelineMarker = styled.div`
  position: absolute;
  left: -1.5rem;
  top: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${props => props.theme.colors.gradient};
  border: 4px solid ${props => props.theme.colors.dark};
  box-shadow: ${props => props.theme.shadows.glow};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    left: -1rem;
    width: 15px;
    height: 15px;
  }
`;

export const TimelineContent = styled.div`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(10px);
    border-color: ${props => props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.glow};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 1.5rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.25rem;
  }
`;

export const ExperiencePeriod = styled.div`
  color: ${props => props.theme.colors.primary};
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const ExperienceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1.25rem;
  }
`;

export const ExperienceCompany = styled.div`
  color: ${props => props.theme.colors.secondary};
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 1rem;
`;

export const ExperienceDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: 1.5rem;
`;

export const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const TechTag = styled.span`
  padding: 0.4rem 0.8rem;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 20px;
  font-size: 0.85rem;
  color: ${props => props.theme.colors.primary};
  font-weight: 500;
`;
