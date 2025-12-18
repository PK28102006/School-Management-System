import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FiSearch, FiPlus, FiUser, FiMail, FiLayers, FiHash, FiMoreVertical, FiEdit2, FiTrash2, FiUsers, FiUserPlus } from "react-icons/fi";
import AdminSidebar from "./AdminSidebar";
import Topbar from "../../components/common/Topbar";
import { adminAPI } from "../../services/api";

const Layout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
`;

const Main = styled.main`
  margin-left: 250px;
  flex: 1;
  padding: 40px;
  background: #f1f5f9;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 28px;
  color: #1e293b;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 14px;
  margin-top: 5px;
`;

const TabsContainer = styled.div`
  display: flex;
  background: white;
  padding: 6px;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  width: fit-content;
  margin-bottom: 30px;
`;

const Tab = styled.button`
  padding: 10px 24px;
  border-radius: 12px;
  border: none;
  background: ${props => props.$active ? '#2563eb' : 'transparent'};
  color: ${props => props.$active ? 'white' : '#64748b'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    color: ${props => props.$active ? 'white' : '#1e293b'};
    background: ${props => props.$active ? '#2563eb' : '#f1f5f9'};
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02);
  overflow: hidden;
  border: 1px solid #f1f5f9;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: #f8fafc;
  border-radius: 12px;
  padding: 12px 20px;
  margin: 24px;
  border: 1px solid #e2e8f0;
  width: 300px;
  transition: all 0.2s;

  &:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  input {
    border: none;
    background: transparent;
    margin-left: 10px;
    outline: none;
    width: 100%;
    color: #1e293b;
    font-size: 14px;
    
    &::placeholder {
      color: #94a3b8;
    }
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 16px 24px;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid #f1f5f9;
`;

const Td = styled.td`
  padding: 20px 24px;
  color: #334155;
  font-size: 14px;
  border-bottom: 1px solid #f8fafc;

  &:first-child {
    font-weight: 500;
    color: #0f172a;
  }
`;

const Tr = styled.tr`
  transition: all 0.2s;
  
  &:hover {
    background-color: #f8fafc;
  }
  
  &:last-child ${Td} {
    border-bottom: none;
  }
`;

const AvatarCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  margin-right: 12px;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  padding: 30px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #475569;
`;

const StyledInput = styled.input`
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.2s;
  outline: none;
  background: #f8fafc;

  &:focus {
    background: white;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const StyledSelect = styled.select`
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  transition: all 0.2s;
  outline: none;
  background: #f8fafc;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;

  &:focus {
    background-color: white;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: white;
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
  transition: all 0.2s;
  width: fit-content;
  margin: 0 30px 30px;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  color: #94a3b8;

  svg {
    width: 48px;
    height: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }
`;

const AdminStudents = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    className: "",
  });
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState("");
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await adminAPI.getClasses();
      setClasses(response.data || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      setClasses([]);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await adminAPI.getStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        additionalData: {
          rollNumber: formData.rollNumber,
          class: formData.className,
        },
      };

      await adminAPI.registerStudent(payload);
      setMessage("Student created successfully!");
      setFormData({
        name: "",
        email: "",
        password: "",
        rollNumber: "",
        className: "",
      });
      fetchStudents();
      setTimeout(() => {
        setMessage("");
        setActiveTab('list');
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error adding student");
    }
  };

  // Filter students based on search query
  const filteredStudents = students.filter((student) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      student.userId?.name?.toLowerCase().includes(query) ||
      student.userId?.email?.toLowerCase().includes(query) ||
      student.rollNumber?.toLowerCase().includes(query) ||
      student.class?.name?.toLowerCase().includes(query) ||
      student.class?.section?.toLowerCase().includes(query)
    );
  });

  return (
    <Layout>
      <AdminSidebar />
      <Main>
        <Container>
          <Header>
            <div>
              <Title>
                <span style={{ 
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', 
                  color: 'white', 
                  padding: '8px', 
                  borderRadius: '10px',
                  display: 'flex'
                }}>
                  <FiUsers size={24} />
                </span>
                Student Management
              </Title>
              <Subtitle>Manage student enrollments and records</Subtitle>
            </div>
          </Header>

          <TabsContainer>
            <Tab $active={activeTab === 'list'} onClick={() => setActiveTab('list')}>
              <FiLayers /> Directory
            </Tab>
            <Tab $active={activeTab === 'add'} onClick={() => setActiveTab('add')}>
              <FiUserPlus /> Enroll Student
            </Tab>
          </TabsContainer>

          {activeTab === 'list' ? (
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <SearchBar>
                  <FiSearch color="#94a3b8" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search by name, roll no..." 
                    onChange={(e) => handleSearch(e.target.value)}
                  />
                </SearchBar>
              </div>

              {filteredStudents.length === 0 ? (
                <EmptyState>
                  <FiUsers />
                  <h3>No students found</h3>
                  <p>Try adjusting your search or add a new student.</p>
                </EmptyState>
              ) : (
                <Table>
                  <thead>
                    <tr>
                      <Th>Student Name</Th>
                      <Th>Roll Number</Th>
                      <Th>Class</Th>
                      <Th>Email</Th>
                      <Th>Enrollment Date</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.map((student) => (
                      <Tr key={student._id}>
                        <Td>
                          <div style={{ display: 'flex', alignItems: 'center' }}>
                            <AvatarCircle>
                              {(student.userId?.name || '?').charAt(0).toUpperCase()}
                            </AvatarCircle>
                            {student.userId?.name}
                          </div>
                        </Td>
                        <Td>
                          <span style={{ 
                            background: '#eff6ff', 
                            color: '#2563eb', 
                            padding: '4px 10px', 
                            borderRadius: '6px', 
                            fontSize: '12px', 
                            fontWeight: '600' 
                          }}>
                            #{student.rollNumber}
                          </span>
                        </Td>
                        <Td>{student.class?.name} - {student.class?.section}</Td>
                        <Td>{student.userId?.email}</Td>
                        <Td style={{ color: '#94a3b8' }}>
                          {new Date().toLocaleDateString()}
                        </Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card>
          ) : (
            <Card>
              <div style={{ padding: '30px', borderBottom: '1px solid #f1f5f9' }}>
                <h3 style={{ margin: 0, color: '#1e293b' }}>New Enrollment</h3>
                <p style={{ margin: '5px 0 0', color: '#64748b', fontSize: '14px' }}>Enter the student's details below to create a new account.</p>
              </div>
              
              <form onSubmit={handleSubmit}>
                <FormGrid>
                  <FormGroup>
                    <Label>Full Name</Label>
                    <div style={{ position: 'relative' }}>
                      <StyledInput
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. John Doe"
                        style={{ width: '100%', paddingLeft: '40px' }}
                      />
                      <FiUser style={{ position: 'absolute', left: '12px', top: '14px', color: '#94a3b8' }} />
                    </div>
                  </FormGroup>

                  <FormGroup>
                    <Label>Email Address</Label>
                    <div style={{ position: 'relative' }}>
                      <StyledInput
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="student@school.com"
                        style={{ width: '100%', paddingLeft: '40px' }}
                      />
                      <FiMail style={{ position: 'absolute', left: '12px', top: '14px', color: '#94a3b8' }} />
                    </div>
                  </FormGroup>

                  <FormGroup>
                    <Label>Password</Label>
                    <StyledInput
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="••••••••"
                      style={{ width: '100%' }}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Roll Number</Label>
                    <div style={{ position: 'relative' }}>
                      <StyledInput
                        type="text"
                        name="rollNumber"
                        value={formData.rollNumber}
                        onChange={handleChange}
                        required
                        placeholder="e.g. 10A001"
                        style={{ width: '100%', paddingLeft: '40px' }}
                      />
                      <FiHash style={{ position: 'absolute', left: '12px', top: '14px', color: '#94a3b8' }} />
                    </div>
                  </FormGroup>

                  <FormGroup>
                    <Label>Class & Section</Label>
                    <StyledSelect
                      name="className"
                      value={formData.className}
                      onChange={handleChange}
                      required
                      style={{ width: '100%' }}
                    >
                      <option value="">Select a class</option>
                      {classes.map((cls) => (
                        <option key={cls._id} value={cls._id}>
                          {cls.name} - {cls.section}
                        </option>
                      ))}
                    </StyledSelect>
                  </FormGroup>
                </FormGrid>

                {message && (
                  <div style={{ 
                    margin: '0 30px 20px', 
                    padding: '12px', 
                    borderRadius: '8px', 
                    background: message.includes('success') ? '#dcfce7' : '#fee2e2',
                    color: message.includes('success') ? '#166534' : '#991b1b',
                    fontSize: '14px'
                  }}>
                    {message}
                  </div>
                )}

                <SubmitButton type="submit">
                  <FiPlus size={18} />
                  Create Student Account
                </SubmitButton>
              </form>
            </Card>
          )}
        </Container>
      </Main>
    </Layout>
  );
};

export default AdminStudents;
