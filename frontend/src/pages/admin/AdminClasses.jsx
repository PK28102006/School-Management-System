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
  gap: 16px;
  align-items: flex-end;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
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
  width: 100%;

  &:focus {
    border-color: #2563eb;
  }
`;

const Button = styled.button`
  background: #2563eb;
  color: white;
  padding: 11px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #1d4ed8;
  }
`;

const ClassList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ClassItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ClassInfo = styled.div`
  h4 {
    margin: 0 0 4px 0;
    color: #1e293b;
    font-size: 16px;
  }
  span {
    color: #64748b;
    font-size: 14px;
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

const AdminClasses = () => {
  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({ name: "", section: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await adminAPI.getClasses();
      setClasses(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching classes:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addClass(formData);
      setFormData({ name: "", section: "" });
      fetchClasses();
    } catch (error) {
      console.error("Error adding class:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      try {
        await adminAPI.deleteClass(id);
        fetchClasses();
      } catch (error) {
        console.error("Error deleting class:", error);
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
            Manage Classes
          </h1>

          <FormCard onSubmit={handleSubmit}>
            <InputGroup>
              <Label>Class Name (e.g. Grade 10)</Label>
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
              <Label>Section (e.g. A)</Label>
              <Input
                type="text"
                value={formData.section}
                onChange={(e) =>
                  setFormData({ ...formData, section: e.target.value })
                }
                required
              />
            </InputGroup>
            <Button type="submit">Add Class</Button>
          </FormCard>

          <ClassList>
            {loading ? (
              <p>Loading classes...</p>
            ) : (
              classes.map((cls) => (
                <ClassItem key={cls._id}>
                  <ClassInfo>
                    <h4>{cls.name}</h4>
                    <span>Section: {cls.section}</span>
                  </ClassInfo>
                  <DeleteButton onClick={() => handleDelete(cls._id)}>
                    <FaTrash />
                  </DeleteButton>
                </ClassItem>
              ))
            )}
            {!loading && classes.length === 0 && (
              <p style={{ textAlign: "center", color: "#64748b" }}>
                No classes found. Add one above.
              </p>
            )}
          </ClassList>
        </Container>
      </Main>
    </Layout>
  );
};

export default AdminClasses;
