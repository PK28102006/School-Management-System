import React from "react";
import styled from "styled-components";
import {
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";
import Navbar from "../components/common/Navbar";

const Container = styled.div`
  min-height: 100vh;
  background: white;
`;

const Content = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 4rem 2rem;
`;

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 5rem;
`;

const HeaderTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #0F172A; /* Slate 900 */
  margin-bottom: 1rem;
  letter-spacing: -0.025em;
`;

const HeaderSubtitle = styled.p`
  font-size: 1.1rem;
  color: #64748b; /* Slate 500 */
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 80px;
  align-items: flex-start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

// Left Column Styles
const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-top: 10px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 20px;
`;

const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  background: #EFF6FF; /* Blue 50 */
  color: var(--primary); /* Blue 600 */
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  h4 {
    font-size: 1rem;
    font-weight: 700;
    color: #0F172A;
  }
  
  p {
    color: #475569;
    line-height: 1.5;
    font-size: 0.95rem;
  }
`;

const MessageBox = styled.div`
  background: #F8FAFC;
  padding: 24px;
  border-radius: 12px;
  margin-top: 20px;
  border: 1px solid #E2E8F0;

  h4 {
    font-size: 0.95rem;
    font-weight: 700;
    color: #0F172A;
    margin-bottom: 8px;
  }
  
  p {
    color: #475569;
    font-size: 0.9rem;
    line-height: 1.6;
    font-style: italic;
  }
`;

// Right Column (Form) Styles
const FormCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  border: 1px solid #E2E8F0;
`;

const FormTitle = styled.h2`
  font-size: 1.5rem;
  color: #0F172A;
  font-weight: 700;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 12px;

  svg {
    color: var(--primary);
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 600;
  color: #334155;
  font-size: 0.9rem;
`;

const Input = styled.input`
  padding: 12px 16px;
  border: 1px solid #CBD5E1;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #fff;
  color: #0F172A;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  &::placeholder {
    color: #94A3B8;
  }
`;

const TextArea = styled.textarea`
  padding: 12px 16px;
  border: 1px solid #CBD5E1;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #fff;
  color: #0F172A;
  outline: none;
  resize: vertical;
  min-height: 120px;
  transition: all 0.2s;
  font-family: inherit;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  &::placeholder {
    color: #94A3B8;
  }
`;

const SubmitButton = styled.button`
  background: var(--primary); /* Royal Blue */
  color: white;
  border: none;
  padding: 16px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
  
  &:hover {
    background: var(--primary-dark);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
  }
`;

const Contact = () => {
  return (
    <Container>
      <Navbar />
      
      <Content>
        <HeaderSection>
          <HeaderTitle>Get in Touch</HeaderTitle>
          <HeaderSubtitle>
            We would love to hear from you! Whether you have questions, feedback, or inquiries, feel free to reach out.
          </HeaderSubtitle>
        </HeaderSection>

        <GridContainer>
          <LeftColumn>
            <ContactItem>
              <IconWrapper>
                <FaEnvelope />
              </IconWrapper>
              <InfoContent>
                <h4>Email Us</h4>
                <p>info@horizonpublicschool.edu</p>
              </InfoContent>
            </ContactItem>

            <ContactItem>
              <IconWrapper>
                <FaPhone />
              </IconWrapper>
              <InfoContent>
                <h4>Call Us</h4>
                <p>+1 (555) 123-4567</p>
              </InfoContent>
            </ContactItem>

            <ContactItem>
              <IconWrapper>
                <FaMapMarkerAlt />
              </IconWrapper>
              <InfoContent>
                <h4>Visit Us</h4>
                <p>
                  Horizon Public School<br/>
                  123 Education Street<br/>
                  Learning City, LC 12345
                </p>
              </InfoContent>
            </ContactItem>

            <MessageBox>
              <h4>Message to Visitors</h4>
              <p>
                "Your feedback helps us grow and improve. At Horizon Public School, we value communication and collaboration with our school community."
              </p>
            </MessageBox>
          </LeftColumn>

          <FormCard>
            <FormTitle>
              <FaPaperPlane /> Feedback Form
            </FormTitle>
            
            <Form onSubmit={(e) => e.preventDefault()}>
              <InputGroup>
                <Label>Full Name</Label>
                <Input type="text" placeholder="Your Name" />
              </InputGroup>

              <InputGroup>
                <Label>Email Address</Label>
                <Input type="email" placeholder="you@example.com" />
              </InputGroup>

              <InputGroup>
                <Label>Subject</Label>
                <Input type="text" placeholder="What is this about?" />
              </InputGroup>

              <InputGroup>
                <Label>Message / Feedback</Label>
                <TextArea placeholder="Write your message here..." />
              </InputGroup>

              <SubmitButton>
                Submit Feedback
              </SubmitButton>
            </Form>
          </FormCard>
        </GridContainer>
      </Content>
    </Container>
  );
};

export default Contact;
