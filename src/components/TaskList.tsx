import React from "react";
import {
  Card,
  List,
  Button,
  Typography,
  Space,
  Checkbox,
  Empty,
  Spin,
  Badge,
  Popconfirm,
} from "antd";
import {
  PlusOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useTasks } from "../hooks/useTasks";
import { Task } from "../types/task";
import "./TaskList.css";

const { Title, Text } = Typography;

interface TaskListProps {
  onAddTaskClick: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({ onAddTaskClick }) => {
  const {
    tasks,
    loading,
    toggleTask,
    deleteTask,
    getCompletedCount,
    getPendingCount,
  } = useTasks();

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const renderTaskItem = (task: Task) => {
    return (
      <List.Item
        key={task.id}
        className={`task-item ${task.completed ? "completed" : "pending"}`}
        actions={[
          <Popconfirm
            title="Are you sure you want to delete this task?"
            onConfirm={() => deleteTask(task.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="text" icon={<DeleteOutlined />} size="small" danger />
          </Popconfirm>,
        ]}
      >
        <List.Item.Meta
          avatar={
            <Checkbox
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="task-checkbox"
            />
          }
          title={
            <div className="task-item-content">
              <Text
                className={`task-name ${
                  task.completed ? "completed" : "pending"
                }`}
              >
                {task.name}
              </Text>
              {task.completed ? (
                <Badge status="success" text="✅" />
              ) : (
                <Badge status="processing" text="⏳" />
              )}
            </div>
          }
          description={
            <div className="task-dates">
              <Text type="secondary" className="task-date">
                Created: {formatDate(task.createdAt)}
              </Text>
              {task.completedAt && (
                <Text type="success" className="task-date">
                  Completed: {formatDate(task.completedAt)}
                </Text>
              )}
            </div>
          }
        />
      </List.Item>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
        <div className="loading-text">
          <Text>Loading task list...</Text>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      {/* Header with statistics */}
      <Card className="task-stats-card">
        <div className="task-stats-header">
          <div>
            <Title level={2} style={{ margin: 0, color: "#1890ff" }}>
              📝 My Tasks
            </Title>
            <Text type="secondary">Manage your daily tasks</Text>
          </div>
          <div className="task-stats-numbers">
            <div className="task-stat-item">
              <div className="task-stat-number pending">
                {getPendingCount()}
              </div>
              <Text type="secondary">Pending</Text>
            </div>
            <div className="task-stat-item">
              <div className="task-stat-number completed">
                {getCompletedCount()}
              </div>
              <Text type="secondary">Completed</Text>
            </div>
          </div>
        </div>
      </Card>

      {/* Nút thêm công việc */}
      <Card className="add-task-card">
        <Button
          type="primary"
          size="large"
          onClick={onAddTaskClick}
          block
          className="add-task-button"
        >
          ➕ Thêm công việc mới
        </Button>
      </Card>

      {/* Danh sách công việc */}
      <Card
        title={
          <Space>
            <ClockCircleOutlined />
            <span>Danh sách công việc ({tasks.length})</span>
          </Space>
        }
        className="task-list-card"
      >
        {tasks.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                Chưa có công việc nào.
                <br />
                Hãy thêm công việc đầu tiên của bạn!
              </span>
            }
          />
        ) : (
          <List
            dataSource={tasks.sort((a, b) => {
              // Sắp xếp: chưa hoàn thành trước, sau đó theo thời gian tạo
              if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
              }
              return (
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
              );
            })}
            renderItem={renderTaskItem}
            className="task-list"
          />
        )}
      </Card>
    </div>
  );
};
