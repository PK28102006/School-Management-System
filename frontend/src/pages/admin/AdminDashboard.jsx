import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiUsers, FiBriefcase, FiUser, FiTrendingUp, FiCheckCircle } from "react-icons/fi";
import { adminAPI } from "../../services/api";
import AdminSidebar from "./AdminSidebar";
import Topbar from "../../components/common/Topbar";

const Layout = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
`;

const Main = styled.main`
  margin-left: 250px;
  flex: 1;
  padding: 40px;
  background: #f1f5f9;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WelcomeSection = styled.div`
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 32px;
  color: #1e293b;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 16px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
`;

const StatCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02);
  display: flex;
  align-items: center;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #f1f5f9;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
`;

const IconWrapper = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 20px;
  background: ${props => props.$bg || '#f1f5f9'};
  color: ${props => props.$color || '#64748b'};
  flex-shrink: 0;
`;

const StatInfo = styled.div`
  flex: 1;
`;

const StatLabel = styled.h3`
  color: #64748b;
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 6px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  color: #0f172a;
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
`;

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalParents: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getDashboard();
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  return (
    <Layout>
      <AdminSidebar />
      <Main>
        <Container>
          <WelcomeSection>
            <Title>Dashboard Overview</Title>
            <Subtitle>Welcome back, Admin. Here's what's happening today.</Subtitle>
          </WelcomeSection>

          <StatsGrid>
            <StatCard>
              <IconWrapper $bg="#eff6ff" $color="#2563eb">
                <FiUsers />
              </IconWrapper>
              <StatInfo>
                <StatLabel>Total Students</StatLabel>
                <StatValue>{stats.totalStudents}</StatValue>
              </StatInfo>
            </StatCard>

            <StatCard>
              <IconWrapper $bg="#f0fdf4" $color="#16a34a">
                <FiBriefcase />
              </IconWrapper>
              <StatInfo>
                <StatLabel>Total Teachers</StatLabel>
                <StatValue>{stats.totalTeachers}</StatValue>
              </StatInfo>
            </StatCard>

            <StatCard>
              <IconWrapper $bg="#fdf2f8" $color="#db2777">
                <FiUser />
              </IconWrapper>
              <StatInfo>
                <StatLabel>Total Parents</StatLabel>
                <StatValue>{stats.totalParents}</StatValue>
              </StatInfo>
            </StatCard>
          </StatsGrid>

          {/* You can add more creative sections here, e.g., Quick Actions or Recent Activity */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            <div style={{ 
              background: 'white', 
              padding: '30px', 
              borderRadius: '20px', 
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
              border: '1px solid #f1f5f9'
            }}>
              <h3 style={{ margin: '0 0 20px 0', color: '#1e293b' }}>Quick Actions</h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                 <button style={{ 
                   padding: '10px 20px', 
                   background: '#2563eb', 
                   color: 'white', 
                   border: 'none', 
                   borderRadius: '10px', 
                   fontWeight: '600',
                   cursor: 'pointer'
                 }}>Add Student</button>
                 <button style={{ 
                   padding: '10px 20px', 
                   background: '#fff', 
                   color: '#1e293b', 
                   border: '1px solid #e2e8f0', 
                   borderRadius: '10px', 
                   fontWeight: '600',
                   cursor: 'pointer'
                 }}>System Settings</button>
              </div>
            </div>
            
            <div style={{ 
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
              padding: '30px', 
              borderRadius: '20px', 
              color: 'white',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
            }}>
               <h3 style={{ margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <FiCheckCircle color="#4ade80" /> System Status
               </h3>
               <p style={{ margin: 0, color: '#94a3b8' }}>All systems operational. Last backup: Today, 04:00 AM</p>
            </div>
          </div>
        </Container>
      </Main>
    </Layout>
  );
};

export default AdminDashboard;
