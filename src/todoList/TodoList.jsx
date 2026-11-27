import TodoItem from "./TodoItem";

function TodoList({ tasks, onToggle, onDelete }) {

    return (

        <ul className="list-group">

            {tasks.map((task) => (

                <TodoItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />

            ))}

        </ul>

    );
}

export default TodoList;