import React from 'react';
import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartContainer = styled.div`
  background: var(--surface);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  padding: 24px;
  border: 1px solid var(--border);
`;

const ChartTitle = styled.h3`
  margin-bottom: 20px;
  color: var(--text-primary);
  font-weight: 600;
`;

const ChartCard = ({ title, data, dataKey, accentColor }) => {
  return (
    <ChartContainer>
      <ChartTitle>{title}</ChartTitle>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="name" stroke="var(--text-secondary)" />
          <YAxis stroke="var(--text-secondary)" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'var(--surface)', 
              borderColor: 'var(--border)', 
              color: 'var(--text-primary)' 
            }} 
          />
          <Bar dataKey={dataKey} fill={accentColor} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default ChartCard;