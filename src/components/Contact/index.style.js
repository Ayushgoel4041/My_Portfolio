import styled from 'styled-components';

export const ContactContainer = styled.section`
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

export const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const ContactColumn = styled.div`
  min-height: 100%;
  display: flex;
`;

export const ContactInfoCard = styled.div`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 2.5rem;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 2rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.5rem;
  }
`;

export const ContactInfoTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 1rem;
`;

export const ContactInfoDescription = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.8;
  margin-bottom: 2rem;
  flex: 1;
`;

export const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const ContactInfoItem = styled.a`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  min-height: 44px;
  background: rgba(99, 102, 241, 0.05);
  border-radius: 15px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;

  &:hover {
    transform: translateX(10px);
    border-color: ${props => props.theme.colors.primary};
    background: rgba(99, 102, 241, 0.1);
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 0.9rem 1rem;
  }
`;

export const ContactIcon = styled.div`
  font-size: 2rem;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.gradient};
  border-radius: 12px;
`;

export const ContactInfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const ContactInfoLabel = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const ContactInfoValue = styled.span`
  color: ${props => props.theme.colors.text};
  font-weight: 600;
  font-size: 1rem;
`;

export const ContactFormCard = styled.div`
  background: ${props => props.theme.colors.darkSecondary};
  padding: 2.5rem;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 2rem;
  }

  @media (max-width: ${props => props.theme.breakpoints.smallMobile}) {
    padding: 1.5rem;
  }
`;

export const FormTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 2rem;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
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
  font-size: 0.95rem;
`;

export const FormInput = styled.input`
  padding: 1rem;
  min-height: 48px;
  background: rgba(99, 102, 241, 0.05);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 10px;
  color: ${props => props.theme.colors.text};
  font-size: 1rem;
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

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    min-height: 44px;
  }
`;

export const FormTextarea = styled.textarea`
  padding: 1rem;
  min-height: 120px;
  background: rgba(99, 102, 241, 0.05);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 10px;
  color: ${props => props.theme.colors.text};
  font-size: 1rem;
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.gradient};
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.theme.shadows.glow};
  margin-top: 0.5rem;
  box-sizing: border-box;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.6);
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    height: 44px;
    padding: 0 1.5rem;
    font-size: 0.95rem;
  }
`;
