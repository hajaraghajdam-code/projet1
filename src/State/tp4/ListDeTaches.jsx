import React, {useState} from 'react'
function ListDeTaches() {
    const [newtask,setNewTask] = useState('')
    const [tasks,setTasks] = useState([])
    function ajouter()
        {
            if(newtask.trim() === '')
            {
                alert('le champs est obligatoire')
                return;
            }
        }
        if(tasks.includes(newtask)==true)
        {
            alert('veuillez changer le nom de la tache')
            return;
        }
        setNewTask ([...tasks,newtask])
        setNewTask =('')
        function Supprimer(taskasupprimer)
        {
            let newtasks = tasks.filter((task)=>task !== taskasupprimer)
            setTasks(newtasks)
        }
  return (
    <div>
        saisir votre tache : <input type='text' value={newtask} onChange={(e)=>setNewTask(e.target.value)}/>
        <button onClick={ajouter}>Ajouter</button>
        <h2>liste des taches :</h2>
        <ul>
            {tasks.map((task,index)=>
                <li key = {index}>
                    {task} - <button onClick={()=>Supprimer(task)}>Supprimer</button>
                </li>
            )}
        </ul>
        <p>le nombre de tache trouvé est : {tasks.length}</p>
    </div>
  )
}
export default ListDeTaches