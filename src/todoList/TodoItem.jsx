function TodoItem({ task, onToggle, onDelete }) {

    return (

        <li
            className={
                task.done == 1
                    ? "list-group-item list-group-item-success d-flex justify-content-between align-items-center"
                    : "list-group-item list-group-item-warning d-flex justify-content-between align-items-center"
            }
        >

            <span>
                {task.title}
            </span>


            <div>

                <button
                    className="btn btn-success me-2"
                    onClick={() => onToggle(task.id)}
                >
                    {task.done == 1 ? "Annuler" : "Terminer"}
                </button>


                <button
                    className="btn btn-danger"
                    onClick={() => onDelete(task.id)}
                >
                    Supprimer
                </button>

            </div>

        </li>

    );
}

export default TodoItem;