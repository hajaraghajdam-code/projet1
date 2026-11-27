import "./TodoList.css";
function TodoList (){
    const tasks = [
        { id: 1, titre: "Réviser React", fait: true },
        { id: 2, titre: "Faire les exercices", fait: false },
        { id: 3, titre: "Lire la doc JSX", fait: false },
        { id: 4, titre: "Préparer l'exposé", fait: true }
    ]
    return(
        <div>
            <h1>Liste des taches:</h1>
            <span style={{fontSize:'italic'}}>le nombre total de tâches : {tasks.length}</span>
            <ul>
                {
                    tasks.map((task) =>
                    <li key={task.id} className={task.fait ? "done" : "todo-item"}>{task.fait ? "✅" : " "} {task.titre}</li>
                )}
                {/*داخل نفس map()، جوج <li> ديال نفس task عندهم نفس key*/}
            </ul>
            <ol>
                {tasks.filter((t) => !t.fait)
                      .map((task) => (
                            <li key={task.id}>{task.titre}</li>
                ))}
            </ol>
        </div>
    );
}
export default TodoList;