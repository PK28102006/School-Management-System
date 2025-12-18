import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const FooterContainer = styled.footer`
  background: #0F172A; /* Slate 900 */
  color: white;
  padding: 60px 5%;
  border-top: 1px solid #1E293B;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 0.95rem;
  color: #94A3B8;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 30px;
  }
`;

const Copyright = styled.div`
  font-weight: 500;
  color: #CBD5E1;
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 32px;
  align-items: center;

  a {
    color: #94A3B8;
    text-decoration: none;
    transition: all 0.2s ease;
    font-weight: 500;
    position: relative;

    &:hover {
      color: white;
    }

    &::after {
      content: '';
      position: absolute;
      width: 0;
      height: 1px;
      bottom: -4px;
      left: 0;
      background-color: white;
      transition: width 0.2s ease;
    }

    &:hover::after {
      width: 100%;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <Copyright>© 2024 Horizon Public School. All rights reserved.</Copyright>
        <FooterLinks>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms and Conditions</Link>
        </FooterLinks>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
