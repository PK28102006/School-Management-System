import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { parentAPI } from "../../services/api";
import { FiHome, FiCalendar, FiMail, FiBarChart } from "react-icons/fi";

const AttendanceTable = styled.table`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  th,
  td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }

  th {
    background: #0ea5e9;
    color: white;
  }
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  background: ${(props) =>
    props.status === "present" ? "#10b981" : "#ef4444"};
  color: white;
`;

const ParentAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await parentAPI.getAttendance();
      setAttendance(response.data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/parent/dashboard", icon: <FiHome />, onClick: () => navigate("/parent/dashboard") },
    { label: "Attendance", path: "/parent/attendance", icon: <FiCalendar />, onClick: () => navigate("/parent/attendance") },
    { label: "Communication", path: "/parent/messages", icon: <FiMail />, onClick: () => navigate("/parent/messages") },
    { label: "Reports", path: "/parent/reports", icon: <FiBarChart />, onClick: () => navigate("/parent/reports") },
  ];

  return (
    <DashboardLayout role="parent" sidebarItems={sidebarItems} sidebarColor="#db2777">
        <h1>Child's Attendance</h1>
        <AttendanceTable>
          <thead>
            <tr>
              <th>Child Name</th>
              <th>Date</th>
              <th>Subject</th>
              <th>Class</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record, index) => (
              <tr key={index}>
                <td>{record.childName || "N/A"}</td>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>{record.subject}</td>
                <td>{record.classId}</td>
                <td>
                  <StatusBadge status={record.status}>
                    {record.status}
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </AttendanceTable>
    </DashboardLayout>
  );
};

export default ParentAttendance;
