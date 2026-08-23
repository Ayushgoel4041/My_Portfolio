import styled from 'styled-components';

export const HeroContainer = styled.section`
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: calc(5rem + env(safe-area-inset-top)) ${props => props.theme.spacing.sectionX} 2rem;
  background: ${props => props.theme.colors.dark};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-top: calc(4.5rem + env(safe-area-inset-top));
    align-items: flex-start;
    padding-bottom: 3rem;
  }
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: center;
  z-index: 2;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

export const HeroTextContainer = styled.div`
  z-index: 2;
  min-width: 0;
`;

export const Greeting = styled.p`
  font-size: clamp(0.95rem, 2.5vw, 1.25rem);
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 0.5rem;
  font-weight: 400;
`;

export const Name = styled.h1`
  font-size: clamp(2rem, 7vw, 4rem);
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.15;
  display: flex;
  gap: clamp(0.5rem, 2vw, 1rem);
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

export const NameText = styled.span`
  color: ${props => props.gradient 
    ? 'transparent' 
    : props.theme.colors.text};
  ${props => props.gradient && `
    background: ${props.theme.colors.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  `}
`;

export const Title = styled.h2`
  font-size: clamp(1.25rem, 4vw, 2.5rem);
  font-weight: 600;
  margin-bottom: 1.5rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  color: ${props => props.theme.colors.textSecondary};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

export const TitleWord = styled.span`
  &:nth-child(2) {
    color: ${props => props.theme.colors.primary};
  }
`;

export const Description = styled.p`
  font-size: clamp(0.9rem, 2.5vw, 1.1rem);
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 2rem;
  line-height: 1.8;
  max-width: 500px;
  word-wrap: break-word;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    flex-direction: column;
    width: 100%;
    gap: 0.75rem;

    > div {
      width: 100%;
    }
  }
`;

export const PrimaryButton = styled.button`
  padding: 0 2rem;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.gradient};
  color: white;
  border: none;
  border-radius: 50px;
  font-size: clamp(0.9rem, 2vw, 1rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.theme.shadows.glow};
  box-sizing: border-box;
  white-space: nowrap;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(99, 102, 241, 0.6);
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    width: 100%;
    height: 46px;
  }
`;

export const SecondaryButton = styled.a`
  padding: 0 2rem;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: ${props => props.theme.colors.text};
  border: 2px solid ${props => props.theme.colors.primary};
  border-radius: 50px;
  font-size: clamp(0.9rem, 2vw, 1rem);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-sizing: border-box;
  white-space: nowrap;

  @media (hover: hover) {
    &:hover {
      background: ${props => props.theme.colors.primary};
      transform: translateY(-2px);
    }
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    width: 100%;
    height: 46px;
  }
`;

export const HeroVisual = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: clamp(220px, 40vw, 500px);
  min-width: 0;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    height: clamp(180px, 30vw, 280px);
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    height: 180px;
  }
`;

export const CanvasContainer = styled.div`
  width: 100%;
  height: 100%;
  max-width: 400px;
`;

export const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const ScrollArrow = styled.div`
  font-size: 2rem;
  color: ${props => props.theme.colors.primary};
  cursor: pointer;
`;

export const BackgroundElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
`;

export const Blob1 = styled.div`
  position: absolute;
  width: min(500px, 80vw);
  height: min(500px, 80vw);
  background: ${props => props.theme.colors.gradient};
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  opacity: 0.1;
  top: -200px;
  left: -200px;
  animation: blob 20s infinite;

  @keyframes blob {
    0%, 100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(50px, -50px) scale(1.1);
    }
    66% {
      transform: translate(-50px, 50px) scale(0.9);
    }
  }
`;

export const Blob2 = styled.div`
  position: absolute;
  width: min(400px, 70vw);
  height: min(400px, 70vw);
  background: ${props => props.theme.colors.gradientSecondary};
  border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  opacity: 0.1;
  bottom: -150px;
  right: -150px;
  animation: blob2 25s infinite;

  @keyframes blob2 {
    0%, 100% {
      transform: translate(0, 0) scale(1);
    }
    50% {
      transform: translate(-30px, 30px) scale(1.15);
    }
  }
`;

export const Blob3 = styled.div`
  position: absolute;
  width: min(300px, 60vw);
  height: min(300px, 60vw);
  background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
  border-radius: 40% 60% 60% 40% / 70% 30% 70% 30%;
  opacity: 0.1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: blob3 30s infinite;

  @keyframes blob3 {
    0%, 100% {
      transform: translate(-50%, -50%) rotate(0deg);
    }
    50% {
      transform: translate(-50%, -50%) rotate(180deg);
    }
  }
`;
