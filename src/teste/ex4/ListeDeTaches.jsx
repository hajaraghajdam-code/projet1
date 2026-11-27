import React, { useState } from "react";
function ListeDeTaches() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const ajouterTache = () => {
        if (newTask.trim() === "" || tasks.includes(newTask)) return;
        setTasks([...tasks, newTask]);
        setNewTask("");
      };
    const supprimerTache = (task) => {
        setTasks(tasks.filter((t) => t !== task));
      };
  return (
    <div>
      <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nouvelle tâche"
      />
      <button onClick={ajouterTache}>Ajouter</button>
      <ul>
          {tasks.map((task, index) => (
              <li key={index}>
                  {task} <button onClick={() => supprimerTache(task)}>🗑️</button>
              </li>
          ))}</ul>
          <p>Nombre de tâches : {tasks.length}</p>
    </div>
  );
}
export default ListeDeTaches;