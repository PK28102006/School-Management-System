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
    background: #6c5ce7;
    color: white;
  }
`;

const StatusBadge = styled.span`
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: bold;
  display: inline-block;

  &.present {
    background: #00b894;
    color: white;
  }

  &.absent {
    background: #ef4444;
    color: white;
  }
`;

const Card = styled.div`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
`;

const StatCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;

  .label {
    font-size: 14px;
    color: #666;
    margin-bottom: 10px;
  }

  .value {
    font-size: 36px;
    font-weight: bold;

    &.total {
      color: #3b82f6;
    }

    &.present {
      color: #00b894;
    }

    &.absent {
      color: #ef4444;
    }
  }

  .percentage {
    font-size: 14px;
    color: #666;
    margin-top: 5px;
  }
`;

const StudentAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await studentAPI.getAttendance();
      setAttendance(response.data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      // Fallback to empty array if API fails
      setAttendance([]);
    }
  };

  const getPresentCount = () => {
    return attendance.filter((record) => record.status === "present").length;
  };

  const getAbsentCount = () => {
    return attendance.filter((record) => record.status === "absent").length;
  };

  const getAttendancePercentage = () => {
    if (attendance.length === 0) return 0;
    return ((getPresentCount() / attendance.length) * 100).toFixed(1);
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
        <h1>My Attendance</h1>

        <StatsContainer>
          <StatCard>
            <div className="label">Total Classes</div>
            <div className="value total">{attendance.length}</div>
          </StatCard>
          <StatCard>
            <div className="label">Present</div>
            <div className="value present">{getPresentCount()}</div>
            <div className="percentage">
              {getAttendancePercentage()}% Attendance
            </div>
          </StatCard>
          <StatCard>
            <div className="label">Absent</div>
            <div className="value absent">{getAbsentCount()}</div>
          </StatCard>
        </StatsContainer>

        <Card>
          <h3 style={{ marginBottom: "20px" }}>Attendance History</h3>
          <AttendanceTable>
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Class</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record, index) => (
                <tr key={index}>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>{record.subject}</td>
                  <td>{record.classId}</td>
                  <td>
                    <StatusBadge className={record.status}>
                      {record.status.charAt(0).toUpperCase() +
                        record.status.slice(1)}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </AttendanceTable>
        </Card>
    </DashboardLayout>
  );
};

export default StudentAttendance;
