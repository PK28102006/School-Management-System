import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import {
  FiUsers,
  FiBookOpen,
  FiAward,
  FiCalendar,
  FiShield,
  FiTrendingUp,
  FiUserCheck,
  FiBook,
} from "react-icons/fi";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import SchoolBg from "../assets/school_bg.jpg";

const Container = styled.div`
  min-height: 100vh;
  background: var(--background);
`;

const HeroSection = styled.section`
  background: linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.75)), url(${SchoolBg});
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  padding: 140px 5% 160px;
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50px;
    right: -50px;
    width: 200px;
    height: 200px;
    background: rgba(255, 255, 255, 0.05); /* Subtle overlay */
    border-radius: 50%;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -30px;
    left: 40px;
    width: 150px;
    height: 150px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
  }
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 24px;
  letter-spacing: -0.025em; /* Tighter letter spacing for modern feel */

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  max-width: 700px;
  margin: 0 auto 40px;
  color: #94A3B8; /* Slate 400 */
  line-height: 1.6;
`;

const GetStartedButton = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: 16px 40px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 8px; /* Slightly sharper corners */
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
  }
`;

const FeaturesSection = styled.section`
  padding: 100px 5%;
  background: #F8FAFC; /* Slate 50 */
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: #0F172A; /* Slate 900 */
  margin-bottom: 16px;
  font-weight: 800;
  letter-spacing: -0.025em;
`;

const SectionDescription = styled.p`
  text-align: center;
  color: #64748b; /* Slate 500 */
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto 60px;
  line-height: 1.6;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const FeatureCard = styled.div`
  background: white;
  padding: 40px 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  border: 1px solid #E2E8F0;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    border-color: #CBD5E1;
  }

  .icon-box {
    width: 64px;
    height: 64px;
    background: ${(props) => props.$bg};
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    transition: transform 0.3s ease;

    svg {
      font-size: 28px;
      color: ${(props) => props.$color};
    }
  }

  h4 {
    font-size: 1.25rem;
    color: #0F172A;
    margin-bottom: 12px;
    font-weight: 600;
  }

  p {
    color: #475569;
    line-height: 1.6;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 32px;

  @media (max-width: 480px) {
    flex-direction: column;
    padding: 0 20px;
  }
`;

const LearnMoreButton = styled.button`
  background: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 16px 40px;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
    border-color: white;
  }
`;

const Homepage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FiBookOpen />,
      title: "Course Management",
      description: "Comprehensive course and curriculum management system",
      color: "var(--primary)",
      bg: "#EEF2FF",
    },
    {
      icon: <FiCalendar />,
      title: "Attendance Tracking",
      description: "Real-time attendance monitoring and reporting",
      color: "#10B981",
      bg: "#ECFDF5",
    },
    {
      icon: <FiAward />,
      title: "Performance Analytics",
      description: "Track student progress and academic achievements",
      color: "#F59E0B",
      bg: "#FFFBEB",
    },
    {
      icon: <FiTrendingUp />,
      title: "Grade Management",
      description: "Efficient grading and assessment tools",
      color: "#EC4899",
      bg: "#FDF2F8",
    },
  ];

  return (
    <Container>
      <Navbar />

      <HeroSection>
        <HeroTitle>Welcome to Horizon Public School</HeroTitle>
        <HeroSubtitle>
          Empowering education through innovative technology. Connect, Learn, and
          Excel with our comprehensive school management system.
        </HeroSubtitle>
        <ButtonGroup>
          <GetStartedButton onClick={() => navigate("/role-select")}>
            Get Started
          </GetStartedButton>
          <LearnMoreButton onClick={() => navigate("/about")}>
            Learn More
          </LearnMoreButton>
        </ButtonGroup>
      </HeroSection>

      <FeaturesSection>
        <SectionTitle>Why Choose Horizon Public School?</SectionTitle>
        <SectionDescription>
          Our comprehensive school management system provides all the tools you
          need for modern education.
        </SectionDescription>

        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index} $color={feature.color} $bg={feature.bg}>
              <div className="icon-box">{feature.icon}</div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>

      <Footer />
    </Container>
  );
};

export default Homepage;
