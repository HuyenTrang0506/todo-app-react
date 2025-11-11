import React, { useState } from "react";
import { Card, Input, Button, Form, Typography, Space, message } from "antd";
import {
  ArrowLeftOutlined,
  SaveOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useTasks } from "../hooks/useTasks";
import "./AddTask.css";

const { Title, Text } = Typography;
const { TextArea } = Input;

interface AddTaskProps {
  onBack: () => void;
  onTaskAdded?: () => void;
}

export const AddTask: React.FC<AddTaskProps> = ({ onBack, onTaskAdded }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { addTask } = useTasks();

  const handleSave = async (values: { taskName: string }) => {
    try {
      setLoading(true);

      if (!values.taskName || values.taskName.trim().length === 0) {
        message.error("Vui lòng nhập tên công việc!");
        return;
      }

      if (values.taskName.trim().length > 100) {
        message.error("Tên công việc không được vượt quá 100 ký tự!");
        return;
      }

      await addTask(values.taskName);
      message.success("Đã thêm công việc mới thành công!");
      form.resetFields();

      if (onTaskAdded) {
        onTaskAdded();
      }

      // Tự động quay lại màn hình chính sau khi thêm thành công
      setTimeout(() => {
        onBack();
      }, 1000);
    } catch (error) {
      console.error("Error adding task:", error);
      message.error("Có lỗi xảy ra khi thêm công việc!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-task-container">
      <Card className="add-task-card">
        {/* Header */}
        <div className="add-task-header">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={onBack}
            className="back-button"
          >
            Quay lại
          </Button>
          <div className="header-content">
            <Title level={2} className="page-title">
              ➕ Thêm công việc mới
            </Title>
            <Text type="secondary">
              Nhập thông tin công việc cần thêm vào danh sách
            </Text>
          </div>
        </div>

        {/* Form */}
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          className="add-task-form"
        >
          <Form.Item
            label={
              <span className="form-label">
                <PlusOutlined /> Tên công việc
              </span>
            }
            name="taskName"
            rules={[
              { required: true, message: "Vui lòng nhập tên công việc!" },
              {
                max: 100,
                message: "Tên công việc không được vượt quá 100 ký tự!",
              },
              {
                validator: (_, value) => {
                  if (value && value.trim().length === 0) {
                    return Promise.reject("Tên công việc không được để trống!");
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <TextArea
              placeholder="Nhập tên công việc cần làm..."
              autoSize={{ minRows: 3, maxRows: 6 }}
              maxLength={100}
              showCount
              className="task-input"
            />
          </Form.Item>

          <Form.Item className="form-actions">
            <Space size="middle">
              <Button
                type="default"
                onClick={onBack}
                className="cancel-button"
                disabled={loading}
              >
                Hủy
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SaveOutlined />}
                loading={loading}
                className="save-button"
              >
                {loading ? "Đang lưu..." : "Lưu công việc"}
              </Button>
            </Space>
          </Form.Item>
        </Form>

        {/* Hướng dẫn */}
        <Card className="guide-card" size="small">
          <Title level={5} className="guide-title">
            💡 Gợi ý
          </Title>
          <ul className="guide-list">
            <li>Hãy mô tả công việc một cách rõ ràng và cụ thể</li>
            <li>
              Sử dụng động từ hành động để bắt đầu (VD: "Hoàn thành...", "Chuẩn
              bị...", "Liên hệ...")
            </li>
            <li>Tránh các công việc quá chung chung hoặc mơ hồ</li>
          </ul>
        </Card>
      </Card>
    </div>
  );
};
