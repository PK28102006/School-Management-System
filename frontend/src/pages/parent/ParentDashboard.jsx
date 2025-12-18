import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { parentAPI } from "../../services/api";
import { FiHome, FiCalendar, FiMail, FiBarChart, FiBell, FiCheckCircle } from "react-icons/fi";

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const ChildGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
`;

const ChildCard = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  border: 1px solid #f1f5f9;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ChildHeader = styled.div`
  background: linear-gradient(135deg, #f472b6 0%, #db2777 100%);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  color: white;
`;

const Avatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: white;
  color: #db2777;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
`;

const ChildInfo = styled.div`
  flex: 1;
`;

const ChildName = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
`;

const ChildClass = styled.p`
  margin: 4px 0 0;
  opacity: 0.9;
  font-size: 14px;
`;

const StatsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 24px;
  gap: 20px;
  border-bottom: 1px dashed #e2e8f0;
`;

const MiniStat = styled.div`
  flex: 1;
  background: #fdf2f8;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
`;

const StatVal = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #db2777;
`;

const StatLbl = styled.div`
  font-size: 12px;
  color: #9d174d;
  font-weight: 500;
  margin-top: 4px;
`;

const NotificationCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
`;

const NotificationItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
  
  &:last-child {
    border-bottom: none;
  }
`;

const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.$bg || '#fffbeb'};
  color: ${props => props.$color || '#f59e0b'};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ParentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await parentAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/parent/dashboard", icon: <FiHome />, onClick: () => navigate("/parent/dashboard") },
    { label: "Attendance", path: "/parent/attendance", icon: <FiCalendar />, onClick: () => navigate("/parent/attendance") },
    { label: "Communication", path: "/parent/messages", icon: <FiMail />, onClick: () => navigate("/parent/messages") },
    { label: "Reports", path: "/parent/reports", icon: <FiBarChart />, onClick: () => navigate("/parent/reports") },
  ];

  if (!dashboardData) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <DashboardLayout role="parent" sidebarItems={sidebarItems} sidebarColor="#db2777">
      <Container>
         <h1 style={{ fontSize: '28px', color: '#1e293b', marginBottom: '8px', fontWeight: '800' }}>Parent Dashboard</h1>
         <p style={{ color: '#64748b', marginBottom: '40px' }}>Monitor your children's progress and school updates.</p>

         <ChildGrid>
           {dashboardData.children?.map((child, index) => (
             <ChildCard key={index}>
               <ChildHeader>
                 <Avatar>{child.name.charAt(0)}</Avatar>
                 <ChildInfo>
                   <ChildName>{child.name}</ChildName>
                   <ChildClass>{child.class} • Roll #{child.rollNumber || '00'}</ChildClass>
                 </ChildInfo>
               </ChildHeader>
               
               <StatsRow>
                 <MiniStat>
                   <StatVal>{child.attendancePercentage}%</StatVal>
                   <StatLbl>Attendance</StatLbl>
                 </MiniStat>
                 <MiniStat>
                   <StatVal>Active</StatVal>
                   <StatLbl>Status</StatLbl>
                 </MiniStat>
               </StatsRow>
               
               <div style={{ padding: '20px', textAlign: 'center' }}>
                 <button 
                   style={{ 
                     width: '100%', 
                     padding: '12px', 
                     background: 'white', 
                     border: '1px solid #db2777', 
                     color: '#db2777', 
                     borderRadius: '10px', 
                     fontWeight: '600',
                     cursor: 'pointer'
                   }}
                   onClick={() => navigate('/parent/reports')}
                 >
                   View Full Report
                 </button>
               </div>
             </ChildCard>
           ))}
         </ChildGrid>

         <NotificationCard>
           <h3 style={{ margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '10px', color: '#1e293b' }}>
             <FiBell color="#f59e0b" /> Recent Updates
           </h3>
           <NotificationItem>
             <IconWrapper>
               <FiCalendar />
             </IconWrapper>
             <div>
                <div style={{ fontWeight: '600', color: '#334155' }}>Parent-Teacher Meeting</div>
                <div style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                  Scheduled for next Friday, 10:00 AM. Please confirm your availability.
                </div>
             </div>
           </NotificationItem>
           <NotificationItem>
             <IconWrapper $bg="#f0fdf4" style={{ background: '#f0fdf4', color: '#16a34a' }} $color="#16a34a">
               <FiCheckCircle />
             </IconWrapper>
             <div>
                <div style={{ fontWeight: '600', color: '#334155' }}>Fees Payment Confirmed</div>
                <div style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                  Payment for Term 2 has been successfully processed.
                </div>
             </div>
           </NotificationItem>
         </NotificationCard>
      </Container>
    </DashboardLayout>
  );
};

export default ParentDashboard;
