import React from "react";
import styled from "styled-components";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const Container = styled.div`
  min-height: 100vh;
  background: #F8FAFC;
  display: flex;
  flex-direction: column;
`;

const Content = styled.div`
  flex: 1;
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 5% 100px;
  width: 100%;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #0F172A;
  margin-bottom: 2rem;
  font-weight: 800;
  text-align: center;
`;

const Section = styled.section`
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
  border: 1px solid #E2E8F0;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  color: #1E293B;
  margin-bottom: 1.5rem;
  font-weight: 700;
  border-bottom: 2px solid #F1F5F9;
  padding-bottom: 10px;
`;

const Text = styled.p`
  color: #475569;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const List = styled.ul`
  list-style-type: none;
  padding-left: 0;
  color: #475569;
  margin-bottom: 1.5rem;
  
  li {
    margin-bottom: 1rem;
    line-height: 1.6;
    padding-left: 24px;
    position: relative;
    
    &::before {
      content: "•";
      color: #2563EB;
      font-weight: bold;
      position: absolute;
      left: 0;
    }
  }
`;

const TermsConditions = () => {
  return (
    <Container>
      <Navbar />
      <Content>
        <Title>Terms and Conditions</Title>
        
        <Section>
          <Text>
            <strong>Last Updated:</strong> December 18, 2024
          </Text>
          <Text>
            Welcome to Horizon Public School. By accessing or using our website and school management portal, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully.
          </Text>
        </Section>

        <Section>
          <SectionTitle>1. Acceptance of Terms</SectionTitle>
          <Text>
            By accessing this website, you accept these terms and conditions in full. Do not continue to use Horizon Public School's website if you do not accept all of the terms and conditions stated on this page.
          </Text>
        </Section>

        <Section>
          <SectionTitle>2. Use of the Portal</SectionTitle>
          <Text>
            The school management portal is intended for use by authorized students, parents, teachers, and administrators of Horizon Public School. You agree to:
          </Text>
          <List>
            <li>Keep your login credentials confidential and not share them with unauthorized persons.</li>
            <li>Use the portal only for educational and school-related purposes.</li>
            <li>Not attempt to gain unauthorized access to any part of the system.</li>
            <li>Not ensure that any information you provide is accurate and up-to-date.</li>
          </List>
        </Section>

        <Section>
          <SectionTitle>3. Intellectual Property</SectionTitle>
          <Text>
            Unless otherwise stated, Horizon Public School and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved. You may view and/or print pages from the website for your own personal use subject to restrictions set in these terms and conditions.
          </Text>
        </Section>

        <Section>
          <SectionTitle>4. Student Conduct</SectionTitle>
          <Text>
            Students utilizing the portal must adhere to the school's Code of Conduct. Any inappropriate use of the portal, including cyberbullying, harassment, or plagiarism, will result in disciplinary action.
          </Text>
        </Section>

         <Section>
          <SectionTitle>5. Limitation of Liability</SectionTitle>
          <Text>
            Horizon Public School shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your access to, or use of, this website or the school management portal.
          </Text>
        </Section>

        <Section>
          <SectionTitle>6. Changes to Terms</SectionTitle>
          <Text>
            We reserve the right to modify these terms at any time. We will provide notice of significant changes by posting an update on our website. Your continued use of the site after any such changes constitutes your acceptance of the new Terms and Conditions.
          </Text>
        </Section>
      </Content>
      <Footer />
    </Container>
  );
};

export default TermsConditions;
