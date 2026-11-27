import { useEffect, useState } from "react";
import TodoList from "./TodoList";
import "./App.css";

function App() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");


    // Récupérer les tâches depuis PHP
    const getTasks = () => {

        fetch("http://localhost/todoList/backend/getTodos.php")

            .then((response) => response.json())

            .then((data) => {
                setTasks(data);
            })

            .catch((error) => {
                console.error(error);
            });

    };


    // Charger les tâches au démarrage
    useEffect(() => {

        getTasks();

    }, []);


    // Ajouter une tâche
    const addTask = (e) => {

        e.preventDefault();

        if (title.trim() === "") {
            return;
        }

        const formData = new FormData();

        formData.append("title", title);


        fetch(
            "http://localhost/todoList/backend/addTodo.php",
            {
                method: "POST",
                body: formData
            }
        )

            .then((response) => response.json())

            .then(() => {

                setTitle("");

                getTasks();

            })

            .catch((error) => {
                console.error(error);
            });

    };


    // Supprimer une tâche
    const deleteTask = (id) => {

        const formData = new FormData();

        formData.append("id", id);


        fetch(
            "http://localhost/todoList/backend/deleteTodo.php",
            {
                method: "POST",
                body: formData
            }
        )

            .then((response) => response.json())

            .then(() => {

                getTasks();

            })

            .catch((error) => {
                console.error(error);
            });

    };


    // Changer l'état de la tâche
    const toggleTask = (id) => {

        const formData = new FormData();

        formData.append("id", id);


        fetch(
            "http://localhost/todoList/backend/toggleTodo.php",
            {
                method: "POST",
                body: formData
            }
        )

            .then((response) => response.json())

            .then(() => {

                getTasks();

            })

            .catch((error) => {
                console.error(error);
            });

    };


    return (

        <div className="container mt-4">

            {/* Navbar */}

            <nav className="navbar navbar-dark bg-dark mb-4">

                <div className="container-fluid">

                    <span className="navbar-brand">
                        Todo List
                    </span>

                </div>

            </nav>


            <h2 className="mb-3">
                Mes tâches
            </h2>


            {/* Formulaire d'ajout */}

            <form
                onSubmit={addTask}
                className="d-flex gap-2 mb-4"
            >

                <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="Nouvelle tâche"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button
                    type="submit"
                    className="btn btn-primary"
                >
                    Ajouter
                </button>

            </form>


            {/* Liste des tâches */}

            <TodoList
                tasks={tasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
            />

        </div>

    );
}

export default App;