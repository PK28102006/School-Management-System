import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { teacherAPI } from "../../services/api";
import {
  FiHome,
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiMail,
  FiClock,
  FiCheckSquare,
  FiBriefcase
} from "react-icons/fi";

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background: white;
  padding: 24px;
  border-radius: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  border: 1px solid #f1f5f9;
  transition: all 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
`;

const IconBox = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: ${props => props.$bg || '#ecfdf5'};
  color: ${props => props.$color || '#10b981'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 16px;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
`;

const StatLabel = styled.div`
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
`;

const ContentContainer = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  padding: 30px;
  border: 1px solid #f1f5f9;
  height: 100%;
`;

const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 20px 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

const ActionButton = styled.button`
  background: ${props => props.$bg || '#f8fafc'};
  color: ${props => props.$color || '#334155'};
  border: none;
  padding: 20px;
  border-radius: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
    background: white;
  }
`;

const TimelineItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px dashed #e2e8f0;

  &:last-child {
    border-bottom: none;
  }
`;

const TimeBox = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: #64748b;
  width: 80px;
  text-align: right;
  padding-top: 4px;
`;

const EventDetails = styled.div`
  background: #f8fafc;
  padding: 12px 16px;
  border-radius: 12px;
  border-left: 4px solid #3b82f6;
  flex: 1;
`;

const EventTitle = styled.div`
  font-weight: 600;
  color: #334155;
`;

const EventMeta = styled.div`
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
`;

const TeacherDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await teacherAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/teacher/dashboard", icon: <FiHome />, onClick: () => navigate("/teacher/dashboard") },
    { label: "Classes", path: "/teacher/classes", icon: <FiUsers />, onClick: () => navigate("/teacher/classes") },
    { label: "Attendance", path: "/teacher/attendance", icon: <FiCalendar />, onClick: () => navigate("/teacher/attendance") },
    { label: "Assignments", path: "/teacher/assignments", icon: <FiClipboard />, onClick: () => navigate("/teacher/assignments") },
    { label: "Messages", path: "/teacher/messages", icon: <FiMail />, onClick: () => navigate("/teacher/messages") },
  ];

  if (!dashboardData) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <DashboardLayout role="teacher" sidebarItems={sidebarItems}>
       <div style={{ padding: '0 10px' }}>
          <div style={{ marginBottom: '30px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1e293b', marginBottom: '8px' }}>
              Faculty Dashboard
            </h1>
            <p style={{ color: '#64748b' }}>Manage your classes and schedule effectively.</p>
          </div>

          <StatsGrid>
            <StatCard>
              <IconBox $bg="#ecfdf5" $color="#10b981">
                <FiUsers />
              </IconBox>
              <StatContent>
                <StatValue>{dashboardData.totalStudents}</StatValue>
                <StatLabel>Total Students</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <IconBox $bg="#ecfdf5" $color="#10b981">
                <FiBriefcase />
              </IconBox>
              <StatContent>
                <StatValue>{dashboardData.assignedClasses}</StatValue>
                <StatLabel>Active Classes</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <IconBox $bg="#fff1f2" $color="#e11d48">
                <FiClipboard />
              </IconBox>
              <StatContent>
                 <StatValue>{dashboardData.pendingEvaluations}</StatValue>
                 <StatLabel>Pending Review</StatLabel>
              </StatContent>
            </StatCard>
          </StatsGrid>

          <ContentContainer>
             <Card>
               <SectionTitle>
                 <FiClock color="#f59e0b" /> Daily Schedule
               </SectionTitle>
               
               <TimelineItem>
                 <TimeBox>09:00 AM</TimeBox>
                 <EventDetails style={{ borderLeftColor: '#3b82f6' }}>
                    <EventTitle>Mathematics - Class 10A</EventTitle>
                    <EventMeta>Room 302 • Chapter 4: Quadratic Equations</EventMeta>
                 </EventDetails>
               </TimelineItem>

               <TimelineItem>
                 <TimeBox>11:00 AM</TimeBox>
                 <EventDetails style={{ borderLeftColor: '#10b981' }}>
                    <EventTitle>Physics Laboratory - Class 12B</EventTitle>
                    <EventMeta>Lab 2 • Optics Experiment</EventMeta>
                 </EventDetails>
               </TimelineItem>

               <TimelineItem>
                 <TimeBox>02:00 PM</TimeBox>
                 <EventDetails style={{ borderLeftColor: '#f59e0b' }}>
                    <EventTitle>Chemistry - Class 11A</EventTitle>
                    <EventMeta>Room 304 • Organic Chemistry</EventMeta>
                 </EventDetails>
               </TimelineItem>
             </Card>

             <Card>
               <SectionTitle>
                 <FiCheckSquare color="#8b5cf6" /> Quick Actions
               </SectionTitle>
               <QuickActionsGrid>
                  <ActionButton onClick={() => navigate("/teacher/attendance")} $bg="#f5f3ff" $color="#7c3aed">
                    <FiCalendar size={24} />
                    <span>Attendance</span>
                  </ActionButton>
                  <ActionButton onClick={() => navigate("/teacher/assignments")} $bg="#fff7ed" $color="#ea580c">
                    <FiClipboard size={24} />
                    <span>Assignments</span>
                  </ActionButton>
                  <ActionButton onClick={() => navigate("/teacher/messages")} $bg="#ecfdf5" $color="#059669">
                    <FiMail size={24} />
                    <span>Messages</span>
                  </ActionButton>
                  <ActionButton onClick={() => navigate("/teacher/classes")} $bg="#ecfdf5" $color="#10b981">
                    <FiUsers size={24} />
                    <span>Classes</span>
                  </ActionButton>
               </QuickActionsGrid>
             </Card>
          </ContentContainer>
       </div>
    </DashboardLayout>
  );
};

export default TeacherDashboard;
