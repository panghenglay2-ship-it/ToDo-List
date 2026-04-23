import { useState, useEffect } from "react";


export default function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : []
  });
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updated = tasks.map((t, i) =>
        i === editIndex ? { ...t, text: input } : t
      );
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, { text: input, done: false }]);
    }

    setInput("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  function toggleTask(index) {
    const updated = tasks.map((t, i) =>
      i === index ? { ...t, done: !t.done } : t
    );
    setTasks(updated);
  }

  function editTask(index) {
    setInput(tasks[index].text);
    setEditIndex(index);
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.done;
    if (filter === "completed") return task.done;
    return true;
  });

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">✅ Task Manager</h1>

        <div className="inputGroup">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="input"
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
          />
          <button onClick={addTask} className={editIndex !== null ? "updateButton" : "addButton"}>
            {editIndex !== null ? "✏️ Update" : "+ Add"}
          </button>
        </div>

        <div className="filterGroup">
          <button 
            onClick={() => setFilter("all")} 
            className={`filterButton ${filter === "all" ? "activeFilter" : ""}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter("active")} 
            className={`filterButton ${filter === "active" ? "activeFilter" : ""}`}
          >
            Active
          </button>
          <button 
            onClick={() => setFilter("completed")} 
            className={`filterButton ${filter === "completed" ? "activeFilter" : ""}`}
          >
            Done
          </button>
        </div>

        <div className="taskList">
          {filteredTasks.length === 0 ? (
            <p className="emptyState">No tasks to show 🎉</p>
          ) : (
            filteredTasks.map((task, i) => (
              <div key={i} className="taskItem">
                <span
                  onClick={() => toggleTask(i)}
                  className="taskText"
                  style={{
                    textDecoration: task.done ? "line-through" : "none",
                    opacity: task.done ? 0.6 : 1
                  }}
                >
                  {task.text}
                </span>
                <div className="taskButtons">
                  <button onClick={() => editTask(i)} className="editButton">
                    Edit
                  </button>
                  <button onClick={() => deleteTask(i)} className="deleteButton">
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {tasks.length > 0 && (
          <div className="stats">
            {tasks.filter(t => !t.done).length} remaining · {tasks.filter(t => t.done).length} completed
          </div>
        )}
      </div>
    </div>
  );
}