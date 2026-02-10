import { useState } from "react";
import "./TaskForm.css";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="form-container">
        <img src="/logo_toDoList.jpeg" className="logo"></img>
      <h1 className="form-title">TO Do LIST</h1>

      <form onSubmit={handleSubmit}>
        <input
          className="form-input"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-input"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="add-btn" type="submit">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
