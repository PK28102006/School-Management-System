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
  FiCheck,
} from "react-icons/fi";
import { FaCircle } from "react-icons/fa";

const MessagesContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const MessageCard = styled.div`
  padding: 20px;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

const MessageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

const MessageTitle = styled.h3`
  margin: 0;
  color: #1e293b;
`;

const MessageDate = styled.span`
  color: #64748b;
  font-size: 14px;
`;

const MessageContent = styled.p`
  color: #475569;
  line-height: 1.6;
`;

const MessageFrom = styled.span`
  color: #0ea5e9;
  font-weight: 600;
  font-size: 14px;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
`;

const Tab = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: ${props => props.active ? '#00b894' : 'white'};
  color: ${props => props.active ? 'white' : '#64748b'};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: ${props => props.active ? '0 4px 6px -1px rgba(0, 184, 148, 0.2)' : '0 1px 3px rgba(0,0,0,0.1)'};

  &:hover {
    background: ${props => props.active ? '#00a085' : '#f8fafc'};
  }
`;

const UnreadDot = styled(FaCircle)`
  color: #00b894;
  font-size: 8px;
  margin-right: 8px;
`;

const ImportantBadge = styled.span`
  background: #fee2e2;
  color: #ef4444;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 12px;
  margin-left: 8px;
  font-weight: 600;
  text-transform: uppercase;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s;
  display: flex;
  align-items: center;

  &:hover {
    color: #00b894;
    background: #e6fffa;
  }
`;

const MessageRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  cursor: pointer;
  opacity: ${props => props.$read ? 0.7 : 1};
`;

const TeacherMessages = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState("all"); 

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await teacherAPI.getMessages();
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const markAsRead = async (id, e) => {
    e.stopPropagation();
    try {
      await teacherAPI.markAsRead(id);
      setMessages(prev => prev.map(msg => 
        msg._id === id ? { ...msg, isUnread: false } : msg
      ));
    } catch (error) {
      console.error("Error marking as read:", error);
    }
  };

  const filteredMessages = messages.filter(msg => {
    if (filter === 'unread') return msg.isUnread;
    if (filter === 'important') return msg.isImportant;
    return true;
  });

  const sidebarItems = [
    { label: "Dashboard", path: "/teacher/dashboard", icon: <FiHome />, onClick: () => navigate("/teacher/dashboard") },
    { label: "Class Management", path: "/teacher/classes", icon: <FiUsers />, onClick: () => navigate("/teacher/classes") },
    { label: "Attendance", path: "/teacher/attendance", icon: <FiCalendar />, onClick: () => navigate("/teacher/attendance") },
    { label: "Assignments", path: "/teacher/assignments", icon: <FiClipboard />, onClick: () => navigate("/teacher/assignments") },
    { label: "Messages", path: "/teacher/messages", icon: <FiMail />, onClick: () => navigate("/teacher/messages") },
  ];

  return (
    <DashboardLayout role="teacher" sidebarItems={sidebarItems} sidebarColor="#00b894">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 style={{ margin: 0 }}>Messages</h1>
        </div>

        <TabsContainer>
          <Tab active={filter === 'all'} onClick={() => setFilter('all')}>
            All Messages ({messages.length})
          </Tab>
          <Tab active={filter === 'unread'} onClick={() => setFilter('unread')}>
            Unread ({messages.filter(m => m.isUnread).length})
          </Tab>
          <Tab active={filter === 'important'} onClick={() => setFilter('important')}>
            Important ({messages.filter(m => m.isImportant).length})
          </Tab>
        </TabsContainer>

        <MessagesContainer>
           {filteredMessages.length === 0 ? (
             <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
               No messages found in this category.
             </div>
          ) : (
            filteredMessages.map((message, index) => (
            <MessageCard key={message._id || index}>
              <MessageRow $read={!message.isUnread}>
                <div style={{ flex: 1 }}>
                  <MessageHeader>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                       {message.isUnread && <UnreadDot />}
                       <MessageTitle>{message.title}</MessageTitle>
                       {message.isImportant && <ImportantBadge>Important</ImportantBadge>}
                    </div>
                    <MessageDate>
                      {new Date(message.date).toLocaleDateString()}
                    </MessageDate>
                  </MessageHeader>
                  <MessageFrom>From: {message.from}</MessageFrom>
                  <MessageContent>{message.content}</MessageContent>
                </div>
                {message.isUnread && (
                  <ActionButton onClick={(e) => markAsRead(message._id, e)} title="Mark as Read">
                    <FiCheck size={20} />
                  </ActionButton>
                )}
              </MessageRow>
            </MessageCard>
          )))}
        </MessagesContainer>
    </DashboardLayout>
  );
};

export default TeacherMessages;
