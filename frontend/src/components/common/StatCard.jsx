import React from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
  background: var(--surface);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  padding: 24px;
  border-left: 4px solid ${props => props.$accentColor};
  border: 1px solid var(--border);
  border-left-width: 4px;
`;

const CardTitle = styled.h3`
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
`;

const CardValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: ${props => props.$accentColor};
  margin-bottom: 4px;
`;

const CardSubtext = styled.p`
  color: var(--text-secondary);
  font-size: 12px;
`;

const StatCard = ({ title, value, subtext, accentColor }) => {
  return (
    <CardContainer $accentColor={accentColor}>
      <CardTitle>{title}</CardTitle>
      <CardValue $accentColor={accentColor}>{value}</CardValue>
      <CardSubtext>{subtext}</CardSubtext>
    </CardContainer>
  );
};

export default StatCard;