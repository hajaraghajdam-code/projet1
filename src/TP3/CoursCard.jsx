import EtudiantLi from "./EtudiantLi";
function CoursCard(props) {
    const {code, titre, duree, etudiantsInscrits,}=props
    const classe = etudiantsInscrits.length > 2 ? "complet" : "disponible";
  return (
    <div className={classe}>
        <h2>titre:{titre}</h2>
        <p>code: {code}</p>
        <p>duree:{duree} heures</p>
        <ul>
            {etudiantsInscrits.length === 0 ? 
                <li>Aucun étudiant inscrit</li>
             : 
                etudiantsInscrits.map((etudiant,index) => (
                <EtudiantLi
                    key={index}
                    nom={etudiant.nom}
                    email={etudiant.email}
                />
                ))
            }
        </ul>
    </div>
  );
}
export default CoursCard