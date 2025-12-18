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

const CoursesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const CourseCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #6c5ce7;
`;

const StudentCourses = () => {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await studentAPI.getCourses();
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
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
        <h1>My Courses</h1>
        <CoursesGrid>
          {courses.map((course, index) => (
            <CourseCard key={index}>
              <h3>{course.name}</h3>
              <p>
                <strong>Code:</strong> {course.code}
              </p>
              <p>
                <strong>Teacher:</strong> {course.teacher}
              </p>
              <p>
                <strong>Credits:</strong> {course.credits || 3}
              </p>
            </CourseCard>
          ))}
        </CoursesGrid>
    </DashboardLayout>
  );
};

export default StudentCourses;
