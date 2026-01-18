import { useEffect, useState } from "react";
 // make sure this exists in src or public

function App() {
  const [loading, setLoading] = useState(true);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);

    setTimeout(() => setLoading(false), 1500); // splash 1.5s
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    setTasks(tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTask();
  };

 if (loading) {
  return (
    <div className="splash">
      <img src="/logo.png" alt="Logo" className="splash-logo" />
      <h1>My To Do App</h1>
    </div>
  );
}


  return (
    <div className="app-container">
      <h1>My To Do App</h1>

      <p className="task-count">{tasks.filter(t => !t.completed).length} tasks remaining</p>

      <div className="input-row">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      {tasks.length === 0 && <p className="empty-state">No tasks yet. Add your first task!</p>}

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className={t.completed ? "completed" : ""}>
            <span onClick={() => toggleTask(i)}>{t.text}</span>
            <button onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

