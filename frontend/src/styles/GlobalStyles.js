import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    /* Primary Colors */
    /* Primary Colors */
    --primary: #2563EB; /* Royal Blue 600 */
    --primary-light: #60A5FA; /* Blue 400 */
    --primary-dark: #1D4ED8; /* Blue 700 */
    
    /* Secondary Colors */
    --secondary: #0EA5E9; /* Sky 500 */
    
    /* Neutral Colors */
    --background: #F8FAFC; /* Slate 50 */
    --surface: #FFFFFF; /* White */
    --text-primary: #1E293B; /* Slate 800 */
    --text-secondary: #64748B; /* Slate 500 */
    --border: #E2E8F0; /* Slate 200 */
    
    /* Role Accents */
    /* Role Accents */
    --student-accent: #8B5CF6; /* Violet 500 */
    --teacher-accent: #10B981; /* Emerald 500 */
    --parent-accent: #F59E0B; /* Amber 500 */
    --admin-accent: #EF4444; /* Red 500 */
    
    /* Status Colors */
    --success: #22C55E;
    --error: #EF4444;
    --warning: #F59E0B;
    --info: #3B82F6;

    /* Shadows */
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: var(--background);
    color: var(--text-primary);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
  }

  input {
    outline: none;
    font-family: inherit;
  }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const Card = styled.div`
  background: var(--surface);
  border-radius: 16px;
  box-shadow: var(--shadow-md);
  padding: 24px;
  border: 1px solid var(--border);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

export const Button = styled.button`
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  background-color: var(--primary);
  color: white;
  
  &:hover {
    background-color: var(--primary-dark);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 1rem;
  background-color: var(--background);
  color: var(--text-primary);
  transition: all 0.2s ease;
  
  &:focus {
    border-color: var(--primary);
    background-color: var(--surface);
    box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1);
  }

  &::placeholder {
    color: var(--text-secondary);
  }
`;