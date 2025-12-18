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
  FiBook,
} from "react-icons/fi";

const Card = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 20px;
`;

const ClassGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const ClassCard = styled.div`
  background: linear-gradient(135deg, #00b894 0%, #00a085 100%);
  border-radius: 12px;
  padding: 24px;
  color: white;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 184, 148, 0.3);
  }

  h3 {
    margin: 0 0 10px 0;
    font-size: 20px;
  }

  .students {
    margin: 10px 0;
    font-size: 14px;
    opacity: 0.9;
  }

  .subject {
    font-size: 14px;
    opacity: 0.8;
  }
`;

const StudentsList = styled.div`
  margin-top: 20px;
`;

const StudentItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #e0e0e0;

  &:last-child {
    border-bottom: none;
  }

  .student-info {
    flex: 1;

    h4 {
      margin: 0 0 5px 0;
      font-size: 16px;
    }

    p {
      margin: 0;
      font-size: 14px;
      color: #666;
    }
  }

  .student-stats {
    display: flex;
    gap: 20px;

    .stat {
      text-align: center;

      .label {
        font-size: 12px;
        color: #666;
        margin-bottom: 5px;
      }

      .value {
        font-size: 16px;
        font-weight: bold;
        color: #00b894;
      }
    }
  }
`;

const Button = styled.button`
  background: #00b894;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #00a085;
  }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e0e0e0;
`;

const Tab = styled.button`
  background: none;
  border: none;
  padding: 12px 20px;
  cursor: pointer;
  color: ${(props) => (props.active ? "#00b894" : "#666")};
  border-bottom: 3px solid
    ${(props) => (props.active ? "#00b894" : "transparent")};
  font-weight: ${(props) => (props.active ? "bold" : "normal")};
  transition: all 0.2s;

  &:hover {
    color: #00b894;
  }
`;

const TeacherClasses = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      // Placeholder - replace with actual API call
      const mockClasses = [
        {
          id: 1,
          name: "Class 10-A",
          subject: "Mathematics",
          studentCount: 35,
          schedule: "Mon, Wed, Fri - 9:00 AM",
          students: [
            {
              id: 1,
              name: "John Doe",
              rollNo: "001",
              attendance: 92,
              grade: "A",
            },
            {
              id: 2,
              name: "Jane Smith",
              rollNo: "002",
              attendance: 88,
              grade: "B+",
            },
            {
              id: 3,
              name: "Mike Johnson",
              rollNo: "003",
              attendance: 95,
              grade: "A+",
            },
          ],
        },
        {
          id: 2,
          name: "Class 11-B",
          subject: "Physics",
          studentCount: 32,
          schedule: "Tue, Thu - 11:00 AM",
          students: [
            {
              id: 4,
              name: "Sarah Williams",
              rollNo: "001",
              attendance: 90,
              grade: "A",
            },
            {
              id: 5,
              name: "Tom Brown",
              rollNo: "002",
              attendance: 85,
              grade: "B",
            },
          ],
        },
        {
          id: 3,
          name: "Class 12-A",
          subject: "Chemistry",
          studentCount: 28,
          schedule: "Mon, Wed - 2:00 PM",
          students: [
            {
              id: 6,
              name: "Emily Davis",
              rollNo: "001",
              attendance: 94,
              grade: "A+",
            },
            {
              id: 7,
              name: "David Wilson",
              rollNo: "002",
              attendance: 87,
              grade: "B+",
            },
          ],
        },
      ];
      setClasses(mockClasses);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/teacher/dashboard", icon: <FiHome />, onClick: () => navigate("/teacher/dashboard") },
    { label: "Class Management", path: "/teacher/classes", icon: <FiUsers />, onClick: () => navigate("/teacher/classes") },
    { label: "Attendance", path: "/teacher/attendance", icon: <FiCalendar />, onClick: () => navigate("/teacher/attendance") },
    { label: "Assignments", path: "/teacher/assignments", icon: <FiClipboard />, onClick: () => navigate("/teacher/assignments") },
    { label: "Messages", path: "/teacher/messages", icon: <FiMail />, onClick: () => navigate("/teacher/messages") },
  ];

  return (
    <DashboardLayout role="teacher" sidebarItems={sidebarItems} sidebarColor="#00b894">
        <Card>
          <h2>Class Management</h2>

          {!selectedClass ? (
            <ClassGrid>
              {classes.map((cls) => (
                <ClassCard key={cls.id} onClick={() => setSelectedClass(cls)}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "15px",
                    }}
                  >
                    <FiBook size={24} />
                    <h3>{cls.name}</h3>
                  </div>
                  <div className="subject">{cls.subject}</div>
                  <div className="students">
                    <FiUsers style={{ marginRight: "5px" }} />
                    {cls.studentCount} Students
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      marginTop: "10px",
                      opacity: 0.9,
                    }}
                  >
                    {cls.schedule}
                  </div>
                </ClassCard>
              ))}
            </ClassGrid>
          ) : (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <h3>
                    {selectedClass.name} - {selectedClass.subject}
                  </h3>
                  <p style={{ color: "#666", margin: "5px 0" }}>
                    {selectedClass.schedule}
                  </p>
                </div>
                <Button onClick={() => setSelectedClass(null)}>
                  Back to Classes
                </Button>
              </div>

              <TabContainer>
                <Tab
                  active={activeTab === "overview"}
                  onClick={() => setActiveTab("overview")}
                >
                  Overview
                </Tab>
                <Tab
                  active={activeTab === "students"}
                  onClick={() => setActiveTab("students")}
                >
                  Students
                </Tab>
                <Tab
                  active={activeTab === "schedule"}
                  onClick={() => setActiveTab("schedule")}
                >
                  Schedule
                </Tab>
              </TabContainer>

              {activeTab === "overview" && (
                <div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      gap: "20px",
                      marginBottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                      }}
                    >
                      <div style={{ fontSize: "14px", color: "#666" }}>
                        Total Students
                      </div>
                      <div
                        style={{
                          fontSize: "32px",
                          fontWeight: "bold",
                          color: "#00b894",
                        }}
                      >
                        {selectedClass.studentCount}
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                      }}
                    >
                      <div style={{ fontSize: "14px", color: "#666" }}>
                        Average Attendance
                      </div>
                      <div
                        style={{
                          fontSize: "32px",
                          fontWeight: "bold",
                          color: "#00b894",
                        }}
                      >
                        91%
                      </div>
                    </div>
                    <div
                      style={{
                        background: "#f5f5f5",
                        padding: "20px",
                        borderRadius: "8px",
                      }}
                    >
                      <div style={{ fontSize: "14px", color: "#666" }}>
                        Assignments
                      </div>
                      <div
                        style={{
                          fontSize: "32px",
                          fontWeight: "bold",
                          color: "#00b894",
                        }}
                      >
                        12
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "students" && (
                <StudentsList>
                  {selectedClass.students.map((student) => (
                    <StudentItem key={student.id}>
                      <div className="student-info">
                        <h4>{student.name}</h4>
                        <p>Roll No: {student.rollNo}</p>
                      </div>
                      <div className="student-stats">
                        <div className="stat">
                          <div className="label">Attendance</div>
                          <div className="value">{student.attendance}%</div>
                        </div>
                        <div className="stat">
                          <div className="label">Grade</div>
                          <div className="value">{student.grade}</div>
                        </div>
                      </div>
                    </StudentItem>
                  ))}
                </StudentsList>
              )}

              {activeTab === "schedule" && (
                <div>
                  <h4>Weekly Schedule</h4>
                  <div style={{ marginTop: "15px" }}>
                    <p>
                      <strong>Monday:</strong> 9:00 AM - 10:30 AM
                    </p>
                    <p>
                      <strong>Wednesday:</strong> 9:00 AM - 10:30 AM
                    </p>
                    <p>
                      <strong>Friday:</strong> 9:00 AM - 10:30 AM
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </Card>
    </DashboardLayout>
  );
};

export default TeacherClasses;
