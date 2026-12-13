"use client";
import { useEffect, useState } from "react";
import styles from "./Todo.module.css";


const TodoApp = () => {
  const [task, setTask] = useState("");
  const [tasksArray, setTasksArray] = useState([]);

  const onChange = (e) => {
    setTask(e.target.value);
    console.log(task);
  };

  const addTask = () => {
    if (!task) return;
    setTasksArray((prevTasks) => {
      return [
        ...prevTasks,
        { task: task, completed: false, id: crypto.randomUUID() },
      ];
    });
    setTask("");
  };

  const removeTask = (id) => {
    let res = tasksArray.filter((t) => t.id !== id);
    setTasksArray(res);
  };

  const toggleTask = (id) => {
    const toggledArray = tasksArray.map((t) => {
      return t.id === id ? { ...t, completed: !t.completed } : t;
    });
    setTasksArray(toggledArray);
  };

  useEffect(() => {
    let dataInStorage;
    try {
      dataInStorage = JSON.parse(localStorage.getItem("todoTasks"));
    } catch {
      return;
    }
    if (!Array.isArray(dataInStorage) || dataInStorage.length === 0) return;

    const timeoutId = window.setTimeout(
      () => setTasksArray(dataInStorage),
      0,
    );
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasksArray));
  }, [tasksArray]);

  // Enter-ის listener:
  const onKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className={styles.todoCont}>
      <div className={styles.inputCont}>
        <input
          type="text"
          onChange={onChange}
          value={task}
          onKeyDown={onKeyDown}
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      <ol className={styles.listCont}>
        {tasksArray.map((t, index, array) => {
          return (
            <div key={t.id} className={styles.taskCont}>
              <li
                onClick={() => toggleTask(t.id)}
                className={t.completed ? styles.done : ""}
              >
                {t.task}
              </li>
              <button className={styles.rmBtn} onClick={() => removeTask(t.id)}>
                X
              </button>
            </div>
          );
        })}

        {tasksArray.length === 0 && <h3>{"No tasks:)"}</h3>}
      </ol>
    </div>
  );
};

export default TodoApp;