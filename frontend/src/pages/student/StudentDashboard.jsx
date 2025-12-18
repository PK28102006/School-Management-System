import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { studentAPI } from "../../services/api";
import {
  FiHome,
  FiBook,
  FiCalendar,
  FiClipboard,
  FiBell,
  FiCheckCircle,
  FiClock,
  FiTrendingUp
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
  background: ${props => props.$bg || '#f5f3ff'};
  color: ${props => props.$color || '#8b5cf6'};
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

const ContentGrid = styled.div`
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
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const AssignmentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const AssignmentItem = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.2s;

  &:hover {
    background: #f1f5f9;
  }
`;

const AssignmentIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #fff;
  color: #f59e0b;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`;

const AssignmentInfo = styled.div`
  flex: 1;
`;

const AssignmentTitle = styled.h4`
  margin: 0 0 4px 0;
  color: #334155;
  font-size: 14px;
`;

const AssignmentMeta = styled.div`
  font-size: 12px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-bottom: 24px;
  border-bottom: 1px solid #f1f5f9;
  margin-bottom: 24px;
`;

const Avatar = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%);
  color: white;
  font-size: 32px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
`;

const StudentName = styled.h3`
  margin: 0 0 6px 0;
  color: #1e293b;
  font-size: 20px;
`;

const ClassBadge = styled.span`
  background: #eff6ff;
  color: #2563eb;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  display: inline-block;
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f8fafc;
  font-size: 14px;
  
  &:last-child {
    border-bottom: none;
  }
`;

const Label = styled.span`
  color: #64748b;
`;

const Value = styled.span`
  color: #334155;
  font-weight: 500;
`;

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await studentAPI.getDashboard();
      setDashboardData(response.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/student/dashboard", icon: <FiHome />, onClick: () => navigate("/student/dashboard") },
    { label: "My Courses", path: "/student/courses", icon: <FiBook />, onClick: () => navigate("/student/courses") },
    { label: "Attendance", path: "/student/attendance", icon: <FiCalendar />, onClick: () => navigate("/student/attendance") },
    { label: "Assignments", path: "/student/assignments", icon: <FiClipboard />, onClick: () => navigate("/student/assignments") },
    { label: "Notices", path: "/student/messages", icon: <FiBell />, onClick: () => navigate("/student/messages") },
  ];

  if (!dashboardData) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading dashboard...</div>;

  return (
    <DashboardLayout role="student" sidebarItems={sidebarItems}>
       <div style={{ padding: '0 10px' }}>
          <div style={{ marginBottom: '30px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1e293b', marginBottom: '8px' }}>
              Student Dashboard
            </h1>
            <p style={{ color: '#64748b' }}>Welcome back! Track your progress and updates.</p>
          </div>

          <StatsGrid>
            <StatCard>
              <IconBox $bg="#ecfdf5" $color="#10b981">
                <FiCheckCircle />
              </IconBox>
              <StatContent>
                <StatValue>{dashboardData.attendancePercentage}%</StatValue>
                <StatLabel>Attendance Rate</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <IconBox $bg="#f5f3ff" $color="#8b5cf6">
                <FiBook />
              </IconBox>
              <StatContent>
                <StatValue>{dashboardData.activeCourses}</StatValue>
                <StatLabel>Active Courses</StatLabel>
              </StatContent>
            </StatCard>

            <StatCard>
              <IconBox $bg="#fff7ed" $color="#f59e0b">
                <FiTrendingUp />
              </IconBox>
              <StatContent>
                 <StatValue>{dashboardData.averageGrade}%</StatValue>
                 <StatLabel>Average Grade</StatLabel>
              </StatContent>
            </StatCard>
          </StatsGrid>

          <ContentGrid>
            <Card>
              <SectionHeader>
                <SectionTitle>
                  <FiClock color="#f59e0b" />
                  Recent Assignments
                </SectionTitle>
                <button 
                  onClick={() => navigate('/student/assignments')}
                  style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', fontWeight: '500' }}
                >
                  View All
                </button>
              </SectionHeader>
              
              <AssignmentList>
                {dashboardData.recentAssignments?.length > 0 ? dashboardData.recentAssignments.map((assignment, index) => (
                  <AssignmentItem key={index}>
                    <AssignmentIcon>
                      <FiClipboard size={18} />
                    </AssignmentIcon>
                    <AssignmentInfo>
                      <AssignmentTitle>{assignment.title}</AssignmentTitle>
                      <AssignmentMeta>
                        Deadline: {new Date(assignment.deadline).toLocaleDateString()}
                      </AssignmentMeta>
                    </AssignmentInfo>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#f59e0b', background: '#fffbeb', padding: '4px 8px', borderRadius: '4px' }}>
                      Pending
                    </div>
                  </AssignmentItem>
                )) : (
                  <div style={{ textAlign: 'center', color: '#94a3b8', padding: '20px' }}>
                    No pending assignments
                  </div>
                )}
              </AssignmentList>
            </Card>

            <Card>
              <ProfileSection>
                <Avatar>{dashboardData.student?.name?.charAt(0)}</Avatar>
                <StudentName>{dashboardData.student?.name}</StudentName>
                <ClassBadge>{dashboardData.student?.className} - {dashboardData.student?.section}</ClassBadge>
              </ProfileSection>
              
              <div style={{ padding: '0 10px' }}>
                <DetailRow>
                  <Label>Roll Number</Label>
                  <Value>#{dashboardData.student?.rollNumber}</Value>
                </DetailRow>
                <DetailRow>
                  <Label>Email</Label>
                  <Value>{dashboardData.student?.email}</Value>
                </DetailRow>
                <DetailRow>
                  <Label>Academic Year</Label>
                  <Value>2025-2026</Value>
                </DetailRow>
              </div>
            </Card>
          </ContentGrid>
       </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
