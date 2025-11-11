import { useState, useEffect } from "react";
import { Preferences } from "@capacitor/preferences";
import { Task } from "../types/task";

const TASKS_STORAGE_KEY = "my-tasks";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Load tasks from storage
  const loadTasks = async () => {
    try {
      setLoading(true);
      const { value } = await Preferences.get({ key: TASKS_STORAGE_KEY });
      if (value) {
        const parsedTasks = JSON.parse(value).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          completedAt: task.completedAt
            ? new Date(task.completedAt)
            : undefined,
        }));
        setTasks(parsedTasks);
      }
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save tasks to storage
  const saveTasks = async (tasksToSave: Task[]) => {
    try {
      await Preferences.set({
        key: TASKS_STORAGE_KEY,
        value: JSON.stringify(tasksToSave),
      });
    } catch (error) {
      console.error("Error saving tasks:", error);
    }
  };

  // Add new task
  const addTask = async (name: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      name: name.trim(),
      completed: false,
      createdAt: new Date(),
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
    return newTask;
  };

  // Toggle task completion
  const toggleTask = async (taskId: string) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: !task.completed,
          completedAt: !task.completed ? new Date() : undefined,
        };
      }
      return task;
    });

    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  // Delete task
  const deleteTask = async (taskId: string) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
    await saveTasks(updatedTasks);
  };

  // Get completed tasks count
  const getCompletedCount = () => tasks.filter((task) => task.completed).length;

  // Get pending tasks count
  const getPendingCount = () => tasks.filter((task) => !task.completed).length;

  useEffect(() => {
    loadTasks();
  }, []);

  return {
    tasks,
    loading,
    addTask,
    toggleTask,
    deleteTask,
    getCompletedCount,
    getPendingCount,
    loadTasks,
  };
};
