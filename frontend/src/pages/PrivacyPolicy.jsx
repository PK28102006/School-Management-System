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

const PrivacyPolicy = () => {
  return (
    <Container>
      <Navbar />
      <Content>
        <Title>Privacy Policy</Title>
        
        <Section>
          <Text>
            <strong>Last Updated:</strong> December 18, 2024
          </Text>
          <Text>
             Horizon Public School ("we," "our," or "us") respects your privacy and is committed to protecting the personal information of our students, parents, staff, and website visitors. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our school management portal.
          </Text>
        </Section>


        <Section>
          <SectionTitle>1. Information We Collect</SectionTitle>
          <Text>We may collect personal information that you voluntarily provide to us when you:</Text>
          <List>
            <li>Register for an account (Student, Parent, Teacher, or Admin).</li>
            <li>Fill out forms on our website (e.g., Contact Us, Admissions).</li>
            <li>Communicate with us via email or phone.</li>
          </List>
          <Text>
            The types of information we may collect include your name, email address, phone number, mailing address, student academic records, attendance data, and other relevant educational information.
          </Text>
        </Section>

        <Section>
          <SectionTitle>2. How We Use Your Information</SectionTitle>
          <Text>We use the information we collect for the following purposes:</Text>
          <List>
            <li>To provide and manage educational services and school operations.</li>
            <li>To communicate with you regarding school updates, events, and academic progress.</li>
            <li>To process admissions and enrollment applications.</li>
            <li>To maintain the security and integrity of our school management system.</li>
            <li>To comply with legal obligations and educational regulations.</li>
          </List>
        </Section>

        <Section>
          <SectionTitle>3. Data Security</SectionTitle>
          <Text>
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, please be aware that no method of transmission over the internet or method of electronic storage is 100% secure.
          </Text>
        </Section>

        <Section>
          <SectionTitle>4. Contact Us</SectionTitle>
          <Text>
            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
          </Text>
          <Text>
            <strong>Horizon Public School</strong><br />
            123 Education Street, Learning City<br />
            Email: privacy@horizonpublicschool.edu<br />
            Phone: (555) 123-4567
          </Text>
        </Section>
      </Content>
      <Footer />
    </Container>
  );
};

export default PrivacyPolicy;
