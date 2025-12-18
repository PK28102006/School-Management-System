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

const TextArea = styled.textarea`
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  min-height: 100px;
  resize: vertical;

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

const AnnouncementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const AnnouncementItem = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const AnnouncementInfo = styled.div`
  flex: 1;
  h4 {
    margin: 0 0 8px 0;
    color: #1e293b;
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  p {
    margin: 0;
    color: #475569;
    font-size: 14px;
    line-height: 1.5;
  }
  .meta {
    margin-top: 12px;
    display: flex;
    gap: 16px;
    font-size: 12px;
    color: #64748b;
  }
`;

const AudienceBadge = styled.span`
  background: #e2e8f0;
  color: #475569;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  text-transform: uppercase;
  font-weight: 600;
`;

const DeleteButton = styled.button`
  background: #fee2e2;
  color: #ef4444;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  margin-left: 16px;

  &:hover {
    background: #fecaca;
  }
`;

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    audience: "all",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await adminAPI.getAnnouncements();
      setAnnouncements(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching announcements:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.addAnnouncement(formData);
      setFormData({ title: "", content: "", audience: "all" });
      fetchAnnouncements();
    } catch (error) {
      console.error("Error posting announcement:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      try {
        await adminAPI.deleteAnnouncement(id);
        fetchAnnouncements();
      } catch (error) {
        console.error("Error deleting announcement:", error);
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
            Announcements
          </h1>

          <FormCard onSubmit={handleSubmit}>
            <InputGroup>
              <Label>Title</Label>
              <Input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                placeholder="e.g. School Holiday Notice"
              />
            </InputGroup>

            <InputGroup>
              <Label>Content</Label>
              <TextArea
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                required
                placeholder="Details of the announcement..."
              />
            </InputGroup>

            <InputGroup>
              <Label>Audience</Label>
              <Select
                value={formData.audience}
                onChange={(e) =>
                  setFormData({ ...formData, audience: e.target.value })
                }
              >
                <option value="all">Entire School</option>
                <option value="students">Students Only</option>
                <option value="teachers">Teachers Only</option>
                <option value="parents">Parents Only</option>
              </Select>
            </InputGroup>

            <Button type="submit">Post Announcement</Button>
          </FormCard>

          <AnnouncementList>
            {loading ? (
              <p>Loading announcements...</p>
            ) : (
              announcements.map((announcement) => (
                <AnnouncementItem key={announcement._id}>
                  <AnnouncementInfo>
                    <h4>
                      {announcement.title}
                      <AudienceBadge>{announcement.audience}</AudienceBadge>
                    </h4>
                    <p>{announcement.content}</p>
                    <div className="meta">
                      <span>
                        Posted:{" "}
                        {new Date(announcement.date).toLocaleDateString()}
                      </span>
                    </div>
                  </AnnouncementInfo>
                  <DeleteButton onClick={() => handleDelete(announcement._id)}>
                    <FaTrash />
                  </DeleteButton>
                </AnnouncementItem>
              ))
            )}
            {!loading && announcements.length === 0 && (
              <p style={{ textAlign: "center", color: "#64748b" }}>
                No announcements found. Post one above.
              </p>
            )}
          </AnnouncementList>
        </Container>
      </Main>
    </Layout>
  );
};

export default AdminAnnouncements;
