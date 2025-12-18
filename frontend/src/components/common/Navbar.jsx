import React, { useState } from "react";
import styled from "styled-components";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const NavContainer = styled.nav`
  background: var(--surface);
  padding: 1rem 5%;
  box-shadow: var(--shadow-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 100;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
`;

const DesktopLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: color 0.2s;
  position: relative;

  &:hover, &.active {
    color: var(--primary);
  }
  
  &.active::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--primary);
    border-radius: 2px;
  }
`;

const LoginButton = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;

  &:hover {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  color: var(--text-primary);
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

/* Mobile Modal Styles */
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  z-index: 1000;
  opacity: ${props => (props.$isOpen ? 1 : 0)};
  visibility: ${props => (props.$isOpen ? "visible" : "hidden")};
  transition: opacity 0.3s ease, visibility 0.3s;
  padding-top: 20px;
`;

const ModalContainer = styled.div`
  background: white;
  width: 90%;
  max-width: 400px;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  transform: translateY(${props => (props.$isOpen ? "0" : "-20px")});
  transition: transform 0.3s ease;
  position: relative;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 16px;
`;

const CloseBtn = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #64748b;
  cursor: pointer;
  &:hover { color: var(--text-primary); }
`;

const MobileLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const MobileLink = styled(Link)`
  text-decoration: none;
  color: var(--text-primary);
  font-size: 18px;
  font-weight: 500;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
  
  &:hover {
    color: var(--primary);
    padding-left: 10px;
    background: #f8fafc; 
    /* The screenshot shows clean white integration, but a subtle hover is good */
  }
  
  &:last-of-type {
    border-bottom: none;
  }
`;

const MobileLoginButton = styled.button`
  background: #4F46E5; /* Standard blue/indigo from screenshots */
  color: white;
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: none;
  font-size: 16px;
  font-weight: 600;
  margin-top: 24px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #4338CA;
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleNav = (path) => {
    navigate(path);
    closeMenu();
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <NavContainer>
        <Logo onClick={() => navigate("/")}>
          🎓 Horizon Public School
        </Logo>

        <DesktopLinks>
          <NavLink to="/" className={isActive('/')}>Home</NavLink>
          <NavLink to="/about" className={isActive('/about')}>About</NavLink>
          <NavLink to="/contact" className={isActive('/contact')}>Contact</NavLink>
          <LoginButton onClick={() => navigate("/role-select")}>
            Login
          </LoginButton>
        </DesktopLinks>

        <MobileMenuBtn onClick={toggleMenu}>
          <FiMenu />
        </MobileMenuBtn>
      </NavContainer>

      {/* Mobile Modal Overlay */}
      <Overlay $isOpen={isOpen} onClick={closeMenu}>
        <ModalContainer $isOpen={isOpen} onClick={e => e.stopPropagation()}>
          <ModalHeader>
            <Logo onClick={() => handleNav("/")} style={{ fontSize: '18px' }}>
              🎓 Horizon Public School
            </Logo>
            <CloseBtn onClick={closeMenu}>
              <FiX />
            </CloseBtn>
          </ModalHeader>

          <MobileLinks>
            <MobileLink to="/" onClick={closeMenu}>Home</MobileLink>
            <MobileLink to="/about" onClick={closeMenu}>About</MobileLink>
            <MobileLink to="/contact" onClick={closeMenu}>Contact</MobileLink>
          </MobileLinks>

          <MobileLoginButton onClick={() => handleNav("/role-select")}>
            Login to Portal
          </MobileLoginButton>
        </ModalContainer>
      </Overlay>
    </>
  );
};

export default Navbar;
