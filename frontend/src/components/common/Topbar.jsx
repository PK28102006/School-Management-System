import React from "react";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext";
import { FiBell, FiMenu } from "react-icons/fi";

const TopbarContainer = styled.header`
  padding: 16px 24px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between; /* Changed from flex-end to space-between */
  align-items: center;
  background: white; /* Added background for better visibility */
  border-radius: 16px; /* Added creative touch */
  box-shadow: 0 2px 4px rgba(0,0,0,0.02); /* Subtle shadow */

  @media (max-width: 768px) {
    padding: 16px;
    border-radius: 0; /* Full width on mobile */
    margin-bottom: 0; /* Remove margin on mobile to sit flushing */
    position: sticky;
    top: 0;
    z-index: 99;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: auto; /* Push to right if MenuToggle is present */
`;

const NotificationIcon = styled(FiBell)`
  font-size: 20px;
  color: var(--text-secondary);
  cursor: pointer;

  &:hover {
    color: ${(props) => props.$accent || "var(--primary)"};
  }
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${(props) => props.$bgColor || "var(--primary)"};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #64748b;
  padding: 0;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Topbar = ({ accentColor, onToggleSidebar }) => {
  const { user } = useAuth();

  return (
    <TopbarContainer>
      <MenuToggle onClick={onToggleSidebar}>
        <FiMenu />
      </MenuToggle>
      
      <UserInfo>
        <NotificationIcon $accent={accentColor} />
        <div style={{ textAlign: 'right', display: 'none', lg: 'block' }}>
            <span style={{ display: 'block', fontSize: '14px', fontWeight: '600' }}>{user?.name}</span>
            <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8' }}>{user?.role}</span>
        </div>
        <Avatar $bgColor={accentColor}>{user?.name?.charAt(0)}</Avatar>
      </UserInfo>
    </TopbarContainer>
  );
};

export default Topbar;
