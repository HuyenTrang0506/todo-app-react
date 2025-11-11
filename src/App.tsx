import React, { useState } from "react";
import { Layout, Typography, Space } from "antd";
import { UnorderedListOutlined } from "@ant-design/icons";
import { TaskList } from "./components/TaskList";
import { AddTask } from "./components/AddTask";

const { Header, Content } = Layout;
const { Title } = Typography;

type ViewType = "list" | "add";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("list");

  const renderContent = () => {
    switch (currentView) {
      case "add":
        return (
          <AddTask
            onBack={() => setCurrentView("list")}
            onTaskAdded={() => {
              // Có thể thêm logic refresh data ở đây nếu cần
            }}
          />
        );
      case "list":
      default:
        return <TaskList onAddTaskClick={() => setCurrentView("add")} />;
    }
  };

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          <Space>
            <UnorderedListOutlined className="app-icon" />
            <Title level={3} className="app-title">
              My Tasks
            </Title>
          </Space>
        </div>
      </Header>
      <Content className="app-content">{renderContent()}</Content>
    </Layout>
  );
}

export default App;
