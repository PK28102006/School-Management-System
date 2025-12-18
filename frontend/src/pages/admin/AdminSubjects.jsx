import React, { useState, useEffect } from "react";
import styled from "styled-components";
import AdminSidebar from "./AdminSidebar";
import Topbar from "../../components/common/Topbar";
import { adminAPI } from "../../services/api";
import { FaTrash } from "react-icons/fa";

const Layout = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Main = styled.main`
  margin-left: 250px;
  flex: 1;
  padding: 30px;
  background: #f8fafc;
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const FormCard = styled.form`
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
`;

const Input = styled.input`
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #2563eb;
  }
`;

const Select = styled.select`
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #2563eb;
  }
`;

const Button = styled.button`
  background: #2563eb;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    background: #1d4ed8;
  }
`;

const SubjectList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SubjectItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SubjectInfo = styled.div`
  h4 {
    margin: 0 0 4px 0;
    color: #1e293b;
    font-size: 16px;
  }
  p {
    margin: 0;
    color: #64748b;
    font-size: 13px;
  }
  span {
    color: #2563eb;
    font-size: 12px;
    background: #eff6ff;
    padding: 2px 8px;
    border-radius: 4px;
    margin-right: 8px;
  }
`;

const DeleteButton = styled.button`
  background: #fee2e2;
  color: #ef4444;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #fecaca;
  }
`;

const AdminSubjects = () => {
  const [subjects, setSubjects] = useState([]);

  const [classes, setClasses] = useState([]);
  const [uniqueClasses, setUniqueClasses] = useState([]);
  const [formData, setFormData] = useState({ name: "", code: "", className: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [subjectsRes, classesRes] = await Promise.all([
        adminAPI.getSubjects(),
        adminAPI.getClasses(),
      ]);
      setSubjects(subjectsRes.data);
      setClasses(classesRes.data);
      
      // Extract unique class names
      const uniqueNames = [...new Set(classesRes.data.map(c => c.name))];
      setUniqueClasses(uniqueNames);
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addSubject(formData);
      setFormData({ name: "", code: "", className: "" });
      fetchData();
    } catch (error) {
      console.error("Error adding subject:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      try {
        await adminAPI.deleteSubject(id);
        fetchData();
      } catch (error) {
        console.error("Error deleting subject:", error);
      }
    }
  };

  return (
    <Layout>
      <AdminSidebar />
      <Main>
        <Topbar accentColor="#2563eb" />
        <Container>
          <h1 style={{ marginBottom: "30px", color: "#1e293b" }}>
            Manage Subjects
          </h1>

          <FormCard onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <InputGroup>
                <Label>Subject Name</Label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </InputGroup>
              <InputGroup>
                <Label>Subject Code</Label>
                <Input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  required
                />
              </InputGroup>
            </div>

            <InputGroup>
              <Label>Class</Label>
              <Select
                value={formData.className}
                onChange={(e) =>
                  setFormData({ ...formData, className: e.target.value })
                }
                required
              >
                <option value="">Select Class</option>
                {uniqueClasses.map((className, index) => (
                  <option key={index} value={className}>
                    Class {className}
                  </option>
                ))}
              </Select>
            </InputGroup>

            <Button type="submit">Add Subject</Button>
          </FormCard>

          <SubjectList>
            {loading ? (
              <p>Loading subjects...</p>
            ) : (
              subjects.map((subject) => (
                <SubjectItem key={subject._id}>
                  <SubjectInfo>
                    <h4>{subject.name}</h4>
                    <p>Code: {subject.code}</p>
                    {subject.classes && subject.classes.length > 0 && (
                      <div style={{ marginTop: "8px" }}>
                        <span>
                          Class: {subject.classes[0].name} (All Sections)
                        </span>
                      </div>
                    )}
                  </SubjectInfo>
                  <DeleteButton onClick={() => handleDelete(subject._id)}>
                    <FaTrash />
                  </DeleteButton>
                </SubjectItem>
              ))
            )}
            {!loading && subjects.length === 0 && (
              <p style={{ textAlign: "center", color: "#64748b" }}>
                No subjects found. Add one above.
              </p>
            )}
          </SubjectList>
        </Container>
      </Main>
    </Layout>
  );
};

export default AdminSubjects;
