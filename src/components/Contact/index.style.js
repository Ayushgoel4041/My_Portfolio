import styled from 'styled-components';

export const ContactContainer = styled.section`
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

export const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

export const ContactColumn = styled.div`
  min-height: 100%;
  display: flex;
  min-width: 0;
`;

export const ContactInfoCard = styled.div`
  background: ${props => props.theme.colors.cardBg};
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: 20px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(8px);
`;

export const ContactInfoTitle = styled.h3`
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1rem;
`;

export const ContactInfoDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: 2rem;
  flex: 1;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
`;

export const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ContactInfoItem = styled.a`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  min-height: 44px;
  background: rgba(99, 102, 241, 0.05);
  border-radius: 15px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;
  min-width: 0;

  @media (hover: hover) {
    &:hover {
      transform: translateX(6px);
      border-color: ${props => props.theme.colors.primary};
      background: rgba(99, 102, 241, 0.1);
    }
  }
`;

export const ContactIcon = styled.div`
  font-size: clamp(1.25rem, 4vw, 2rem);
  width: clamp(40px, 10vw, 50px);
  height: clamp(40px, 10vw, 50px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.gradient};
  border-radius: 12px;
  flex-shrink: 0;
`;

export const ContactInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  flex: 1;
`;

export const ContactInfoLabel = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-size: clamp(0.7rem, 2vw, 0.85rem);
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const ContactInfoValue = styled.span`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: clamp(0.85rem, 2.5vw, 1rem);
  word-break: break-all;
  line-height: 1.4;
`;

export const ContactFormCard = styled.div`
  background: ${props => props.theme.colors.cardBg};
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: 20px;
  border: 1px solid ${props => props.theme.colors.cardBorder};
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  backdrop-filter: blur(8px);
`;

export const FormTitle = styled.h3`
  font-size: clamp(1.3rem, 4vw, 1.8rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1.5rem;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  flex: 1;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FormLabel = styled.label`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: clamp(0.85rem, 2.2vw, 0.95rem);
`;

export const FormInput = styled.input`
  padding: 0.85rem 1rem;
  min-height: 48px;
  width: 100%;
  background: rgba(99, 102, 241, 0.05);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 10px;
  color: ${props => props.theme.colors.text};
  font-size: 16px;
  font-family: ${props => props.theme.fonts.primary};
  transition: all 0.3s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    background: rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
`;

export const FormTextarea = styled.textarea`
  padding: 0.85rem 1rem;
  min-height: 120px;
  width: 100%;
  background: rgba(99, 102, 241, 0.05);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 10px;
  color: ${props => props.theme.colors.text};
  font-size: 16px;
  font-family: ${props => props.theme.fonts.primary};
  resize: vertical;
  transition: all 0.3s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    background: rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
`;

export const SubmitButton = styled.button`
  padding: 0 2rem;
  height: 48px;
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.gradient};
  color: white;
  border: none;
  border-radius: 50px;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.theme.shadows.glow};
  margin-top: 0.5rem;
  box-sizing: border-box;

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(99, 102, 241, 0.6);
    }
  }
`;
