import "./StudentsTable.css";
function StudentsTable(){
    const students = [
            { id: 1, nom: "Ali", filiere: "Développement Digital", note: 15 },
            { id: 2, nom: "Sara", filiere: "Gestion", note: 12 },
            { id: 3, nom: "Omar", filiere: "Développement Digital", note: 8 },
            { id: 4, nom: "Lina", filiere: "Droit", note: 17 }
        ];
        const effictif = students.length
        const moyenne = students.reduce((acc,student)=>acc+student.note,0 / effictif).toFixed(2)
return (
    <div>
        <h2>liste de étudiants :</h2>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Filiere</th>
                    <th>Note</th>
                    <th>Résultat</th>
                    <th>Mention</th>
                    <th>Observation</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student,index)=>
                <tr key={index}>
                    <td>{student.id}</td>
                    <td>{student.nom}</td>
                    <td>{student.filiere}</td>
                    <td>{student.note}</td>
                    <td className={student.note>=10 ?"admis" : "ajourne"}>{student.note>=10 ?"admis" : "ajourne"}</td>
                    <td>{student.note>=16 ?"Trés bien" : student.note>=14 ? "Bien" :  student.note>=10 ? "Passable" : "Insuffisant"}</td>
                    <td>{student.note < 10 && "À améliorer"}</td>
                </tr>)}
            </tbody>
            <tfoot>
                <tr>
                    <td colSpan={7}>moyenne gjénéral : {moyenne}</td>
                </tr>
            </tfoot>
        </table>
        <p>
            nombre total d'étudiant : {students.length}
        </p>
    </div>
)
}
export default StudentsTable