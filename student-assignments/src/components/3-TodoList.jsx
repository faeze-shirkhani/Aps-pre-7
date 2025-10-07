import { useState, useEffect } from "react";
const URL = "https://jsonplaceholder.typicode.com/todos";
function TodoList() {
  const [task, setTask] = useState([]); //store tasks
  const [newTask, setNewTask] = useState();

  useEffect(() => {
    async function getToDo() {
      const res = await fetch(`${URL}?_start=0&_limit=5`);
      const data = await res.json();
      setTask(data);
    }
    getToDo();
  }, []);

  async function addNewTask() {
    if (!newTask.trim()) return;
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });
    const data = await res.json();
    setTask((prevTasks) => [...prevTasks, data]);
  }

  async function deleteTask(id) {
    const res = await fetch(`${URL}/${id}`, {
      method: "DELETE",
    });
    setTask(task.filter((t) => t.id !== id));
  }

  function setLineThrough(id) {
    setTask(
      task.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  return (
    <div>
      <h1 className="text-center">ToDo List</h1>
      <div className="d-flex mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="new tasks"
          onChange={(e) => setNewTask(() => e.target.value)}
        />
        <button className="btn btn-primary" onClick={addNewTask}>
          add
        </button>
      </div>
      <ul className="list-group">
        {task.map((t, index) => (
          <li
            className="list-group-item d-flex align-items-center"
            style={{ textDecoration: t.completed ? "line-through" : "none" }}
            key={t.id}
          >
            <input
              className="form-check-input me-2"
              type="checkbox"
              aria-label="Checkbox for following text input"
              id={`task ${index}`}
              onChange={() => setLineThrough(t.id)}
              checked={t.completed || false}
            />
            <label htmlFor={`task ${index}`}>{t.title}</label>

            <i
              className="bi bi-trash ms-auto text-white"
              style={{
                fontSize: "1.5rem",
                background: "red",
                width: 40,
                height: 40,
                textAlign: "center",
                borderRadius: 5,
              }}
              onClick={() => deleteTask(t.id)}
            ></i>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
