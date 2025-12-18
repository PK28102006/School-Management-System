import styled from 'styled-components';
import { Button, Card } from './GlobalStyles';

export const TeacherButton = styled(Button)`
  background: var(--teacher-accent);
  color: white;
  
  &:hover {
    background: #059669; /* Slightly darker emerald */
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  }
`;

export const TeacherCard = styled(Card)`
  border-left: 4px solid var(--teacher-accent);
`;

export const TeacherSidebar = styled.div`
  background: var(--teacher-accent);
  color: white;
  width: 260px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  padding: 24px 0;
  box-shadow: 4px 0 10px rgba(0,0,0,0.1);
  z-index: 100;
`;

export const TeacherLayout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: var(--background);
`;

export const TeacherMain = styled.main`
  margin-left: 260px;
  flex: 1;
  padding: 32px;
  background: var(--background);
`;

export const TeacherTopbar = styled.header`
  background: var(--surface);
  padding: 16px 32px;
  box-shadow: var(--shadow-sm);
  margin-bottom: 32px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;