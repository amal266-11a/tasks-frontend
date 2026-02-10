// src/App.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState([]);

  // دالة تجيب كل المهام من الباك اند
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:3000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // إضافة مهمة جديدة
  const addTask = async (title, description) => {
    await axios.post("http://localhost:3000/tasks", {
      title,
      description,
    });
    fetchTasks();
  };

  const updateTask = async (id, title, description, completed) => {
  await axios.put(`http://localhost:3000/tasks/${id}`, {
    title,
    description,
    completed,
  });

  fetchTasks(); // نرجع نجيب المهام بعد التعديل
};
const bulkUpdate = async (tasksArray) => {
  await axios.patch("http://localhost:3000/tasks", tasksArray);
  fetchTasks(); // نرجع نجيب المهام بعد التعديل
};


  // تغيير حالة الإكمال
  const toggleComplete = async (task) => {
    await axios.put(`http://localhost:3000/tasks/${task.id}`, {
      title: task.title,
      description: task.description,
      completed: !task.completed,
    });
    fetchTasks();
  };

  // حذف مهمة
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:3000/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div >
     
      <TaskForm onAdd={addTask} />

      <hr  />

     <TaskList
  tasks={tasks}
  onToggleComplete={toggleComplete}
  onDelete={deleteTask}
  onUpdate={updateTask}
  onBulkUpdate={bulkUpdate}
/>

    </div>
  );
}

export default App;
