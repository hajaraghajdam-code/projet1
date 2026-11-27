import Etudiant from "./Etudiant"
function Etudiants({data}) {
  return (
    <div>
        <h3>Liste des Étudiants</h3>
        <p>Nombre total d'étudiants : {data.length}</p>
        <div style={{display:"flex"}}>
            {data.map((e) => (
               <Etudiant 
               key={e.code}
               code = {e.code}
               nom = {e.nom}
               prenom = {e.prenom}
               note1 = {e.note1}  
               note2 = {e.note2} 
               note3 = {e.note3}
               //<Etudiant key={e.code} {...e} />
               //e هي étudiant واحد من data.
               //{...e} : دوز جميع المعلومات اللي كاينة فـ e لل Etudiant.
               />
            ))}
        </div>
    </div>
  )
}

export default Etudiants
