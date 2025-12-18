import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/common/DashboardLayout";
import { teacherAPI } from "../../services/api";
import {
  FiHome,
  FiUsers,
  FiClipboard,
  FiCalendar,
  FiMail,
} from "react-icons/fi";

const Form = styled.form`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  min-height: 100px;
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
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

const AssignmentsTable = styled.table`
  width: 100%;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-top: 20px;

  th,
  td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }

  th {
    background: #00b894;
    color: white;
  }
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  background: ${(props) => {
    switch (props.status) {
      case "active":
        return "#00b894";
      case "expired":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  }};
  color: white;
`;

const TeacherAssignments = () => {
  const [assignment, setAssignment] = useState({
    title: "",
    description: "",
    classId: "",
    subject: "",
    deadline: "",
    maxMarks: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [assignedClasses, setAssignedClasses] = useState([]);
  const [assignedSubjects, setAssignedSubjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  useEffect(() => {
    fetchAssignments();
    fetchAssignedClasses();
  }, []);

  const fetchAssignedClasses = async () => {
    try {
      const response = await teacherAPI.getAssignedClasses();
      setAssignedClasses(response.data.classes || []);
      setAssignedSubjects(response.data.subjects || []);
    } catch (error) {
      console.error("Error fetching assigned classes:", error);
    }
  };

  const fetchAssignments = async () => {
    try {
      const response = await teacherAPI.getAssignments();
      setAssignments(response.data);
    } catch (error) {
      console.error("Error fetching assignments:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await teacherAPI.createAssignment(assignment);
      alert("Assignment created successfully!");
      setAssignment({
        title: "",
        description: "",
        classId: "",
        subject: "",
        deadline: "",
        maxMarks: "",
      });
      fetchAssignments(); // Refresh the list
    } catch (error) {
      alert("Error creating assignment");
    }
  };

  const getAssignmentStatus = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    return deadlineDate > now ? "active" : "expired";
  };

  const sidebarItems = [
    { label: "Dashboard", path: "/teacher/dashboard", icon: <FiHome />, onClick: () => navigate("/teacher/dashboard") },
    { label: "Class Management", path: "/teacher/classes", icon: <FiUsers />, onClick: () => navigate("/teacher/classes") },
    { label: "Attendance", path: "/teacher/attendance", icon: <FiCalendar />, onClick: () => navigate("/teacher/attendance") },
    { label: "Assignments", path: "/teacher/assignments", icon: <FiClipboard />, onClick: () => navigate("/teacher/assignments") },
    { label: "Messages", path: "/teacher/messages", icon: <FiMail />, onClick: () => navigate("/teacher/messages") },
  ];

  // Filter assignments based on search query
  const filteredAssignments = assignments.filter((assignment) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      assignment.title?.toLowerCase().includes(query) ||
      assignment.description?.toLowerCase().includes(query) ||
      assignment.subject?.toLowerCase().includes(query) ||
      assignment.classId?.name?.toLowerCase().includes(query)
    );
  });

  return (
    <DashboardLayout role="teacher" sidebarItems={sidebarItems} sidebarColor="#00b894">
        <h1>Create Assignment</h1>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Title</Label>
            <Input
              type="text"
              placeholder="Assignment title"
              value={assignment.title}
              onChange={(e) =>
                setAssignment({ ...assignment, title: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Description</Label>
            <TextArea
              placeholder="Assignment description"
              value={assignment.description}
              onChange={(e) =>
                setAssignment({ ...assignment, description: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Class</Label>
            <Select
              value={assignment.classId}
              onChange={(e) =>
                setAssignment({ ...assignment, classId: e.target.value })
              }
              required
            >
              <option value="">Select Class</option>
              {assignedClasses.map((cls) => (
                <option key={cls._id} value={cls._id}>
                  {cls.name} - {cls.section}
                </option>
              ))}
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>Subject</Label>
            <Select
              value={assignment.subject}
              onChange={(e) =>
                setAssignment({ ...assignment, subject: e.target.value })
              }
              required
            >
              <option value="">Select Subject</option>
              {assignedSubjects.map((subject) => (
                <option key={subject._id} value={subject.name}>
                  {subject.name} ({subject.code})
                </option>
              ))}
            </Select>
          </FormGroup>
          <FormGroup>
            <Label>Deadline</Label>
            <Input
              type="datetime-local"
              value={assignment.deadline}
              onChange={(e) =>
                setAssignment({ ...assignment, deadline: e.target.value })
              }
              required
            />
          </FormGroup>
          <FormGroup>
            <Label>Max Marks</Label>
            <Input
              type="number"
              placeholder="Maximum marks"
              value={assignment.maxMarks}
              onChange={(e) =>
                setAssignment({ ...assignment, maxMarks: e.target.value })
              }
              required
            />
          </FormGroup>
          <Button type="submit">Create Assignment</Button>
        </Form>

        <h2>
          Existing Assignments {searchQuery && `(Filtered: "${searchQuery}")`}
        </h2>
        <AssignmentsTable>
          <thead>
            <tr>
              <th>Title</th>
              <th>Class</th>
              <th>Subject</th>
              <th>Deadline</th>
              <th>Max Marks</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssignments.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  {searchQuery
                    ? `No assignments found matching "${searchQuery}"`
                    : "No assignments found."}
                </td>
              </tr>
            ) : (
              filteredAssignments.map((assignment, index) => (
                <tr key={index}>
                  <td>{assignment.title}</td>
                  <td>{assignment.classId}</td>
                  <td>{assignment.subject}</td>
                  <td>{new Date(assignment.deadline).toLocaleDateString()}</td>
                  <td>{assignment.maxMarks}</td>
                  <td>
                    <StatusBadge
                      status={getAssignmentStatus(assignment.deadline)}
                    >
                      {getAssignmentStatus(assignment.deadline)}
                    </StatusBadge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </AssignmentsTable>
    </DashboardLayout>
  );
};

export default TeacherAssignments;
