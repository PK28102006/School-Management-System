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
} from "react-icons/fi";

const AssignmentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
`;

const AssignmentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #6c5ce7;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  background: ${(props) => {
    if (props.status === "submitted") return "#10b981";
    if (props.status === "overdue") return "#ef4444";
    return "#f59e0b";
  }};
  color: white;
`;

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await studentAPI.getAssignments();
      setAssignments(response.data);
    } catch (error) {
      console.error("Error fetching assignments:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/student/dashboard", icon: <FiHome />, onClick: () => navigate("/student/dashboard") },
    { label: "My Courses", path: "/student/courses", icon: <FiBook />, onClick: () => navigate("/student/courses") },
    { label: "Attendance", path: "/student/attendance", icon: <FiCalendar />, onClick: () => navigate("/student/attendance") },
    { label: "Assignments", path: "/student/assignments", icon: <FiClipboard />, onClick: () => navigate("/student/assignments") },
    { label: "Notices", path: "/student/messages", icon: <FiBell />, onClick: () => navigate("/student/messages") },
  ];

  return (
    <DashboardLayout role="student" sidebarItems={sidebarItems}>
        <h1>My Assignments</h1>
        <AssignmentsGrid>
          {assignments.map((assignment, index) => (
            <AssignmentCard key={index}>
              <h3>{assignment.title}</h3>
              <p>{assignment.description}</p>
              <p>
                <strong>Subject:</strong> {assignment.subject}
              </p>
              <p>
                <strong>Due Date:</strong>{" "}
                {new Date(assignment.deadline).toLocaleDateString()}
              </p>
              <p>
                <strong>Max Marks:</strong> {assignment.maxMarks}
              </p>
              <StatusBadge status={assignment.status || "pending"}>
                {assignment.status || "pending"}
              </StatusBadge>
            </AssignmentCard>
          ))}
        </AssignmentsGrid>
    </DashboardLayout>
  );
};

export default StudentAssignments;
