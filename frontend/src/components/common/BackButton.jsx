import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const StyledButton = styled.button`
  position: absolute;
  top: 40px;
  left: 40px;
  background: white;
  border: 1px solid var(--border, #e2e8f0);
  padding: 12px 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: var(--text-secondary, #64748b);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm, 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  z-index: 10;
  font-size: 1rem;

  &:hover {
    transform: translateX(-5px);
    color: var(--primary, #2563EB);
    border-color: var(--primary, #2563EB);
    box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
  }

  @media (max-width: 768px) {
    top: 20px;
    left: 20px;
    padding: 10px 16px;
    font-size: 0.9rem;
  }
`;

const BackButton = ({ to = "/", label = "Back" }) => {
  const navigate = useNavigate();

  return (
    <StyledButton onClick={() => navigate(to)}>
      <FiArrowLeft /> {label}
    </StyledButton>
  );
};

export default BackButton;
