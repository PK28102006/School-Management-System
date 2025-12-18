import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { FiHome, FiCalendar, FiMail, FiBarChart } from "react-icons/fi";

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 20px;
  text-align: center;
`;

const ParentReports = () => {
  const navigate = useNavigate();

  const sidebarItems = [
    { label: "Dashboard", path: "/parent/dashboard", icon: <FiHome />, onClick: () => navigate("/parent/dashboard") },
    { label: "Attendance", path: "/parent/attendance", icon: <FiCalendar />, onClick: () => navigate("/parent/attendance") },
    { label: "Communication", path: "/parent/messages", icon: <FiMail />, onClick: () => navigate("/parent/messages") },
    { label: "Reports", path: "/parent/reports", icon: <FiBarChart />, onClick: () => navigate("/parent/reports") },
  ];

  return (
    <DashboardLayout role="parent" sidebarItems={sidebarItems} sidebarColor="#db2777">
        <h1>Student Reports</h1>
        <Card>
          <h2>Reports Coming Soon</h2>
          <p>
            Student progress reports and academic performance analytics will be
            available here.
          </p>
        </Card>
    </DashboardLayout>
  );
};

export default ParentReports;
