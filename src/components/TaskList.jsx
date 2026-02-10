import { useState } from "react";
import "./TaskList.css";

function TaskList({ tasks, onToggleComplete, onDelete, onUpdate, onBulkUpdate }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [selectedTasks, setSelectedTasks] = useState([]);

  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const saveEdit = () => {
    onUpdate(editId, editTitle, editDescription, false);
    setEditId(null);
  };

  const toggleSelect = (id) => {
    if (selectedTasks.includes(id)) {
      setSelectedTasks(selectedTasks.filter((t) => t !== id));
    } else {
      setSelectedTasks([...selectedTasks, id]);
    }
  };

  const applyBulkComplete = () => {
    const updates = selectedTasks.map((id) => ({
      id,
      completed: true,
    }));

    onBulkUpdate(updates);
    setSelectedTasks([]);
  };

  return (
    <div className="task-container">
      <button
        className="bulk-btn"
        onClick={applyBulkComplete}
        disabled={selectedTasks.length === 0}
      >
        Mark Selected as Completed
      </button>

      {tasks.map((task) => (
        <div key={task.id} className="task-card">

          <input
            type="checkbox"
            checked={selectedTasks.includes(task.id)}
            onChange={() => toggleSelect(task.id)}
            style={{ marginRight: "10px" }}
          />

          {editId === task.id ? (
            <>
              <input
                className="edit-input"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <input
                className="edit-input"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />

              <button className="btn btn-save" onClick={saveEdit}>Save</button>
              <button className="btn btn-cancel" onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <h3 className="task-title">{task.title}</h3>
              <p className="task-desc">{task.description}</p>

              <button className="btn btn-edit" onClick={() => startEdit(task)}>Edit</button>

              <button className="btn btn-complete" onClick={() => onToggleComplete(task)}>
                {task.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>

              <button className="btn btn-delete" onClick={() => onDelete(task.id)}>
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;
