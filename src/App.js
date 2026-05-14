import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("High");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text) return alert("Enter task");

    const newTask = {
      text,
      priority,
      dueDate,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed" && !task.completed) return false;
    if (filter === "Pending" && task.completed) return false;
    if (!task.text.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className="container">
      <h2>Smart Task Manager</h2>

      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

     <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Completed</option>
        <option>Pending</option>
      </select>

      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <div>
        {filteredTasks.map((task, index) => (
          <div
            key={index}
            className={task.completed ? "task completed" : "task"}
          >
            <strong>{task.text}</strong>
            <p>Priority: {task.priority}</p>
            <p>Due: {task.dueDate || "N/A"}</p>

            <button onClick={() => toggleTask(index)}>✔</button>
            <button onClick={() => deleteTask(index)}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
