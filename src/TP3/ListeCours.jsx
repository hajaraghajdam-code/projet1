import CoursCard from "./CoursCard";
function ListeCours({listeCours}) {
  const totalEtudiants = listeCours.reduce((total,cours)=>total+cours.etudiantsInscrits.length,0);
  return (
    <div>
      <div className="listeCours">
        {listeCours.map(cours=> (
            <CoursCard
            key={cours.code}
            titre={cours.titre}
            code={cours.code}
            duree={cours.duree}
            etudiantsInscrits={cours.etudiantsInscrits}
            />
        ))}
      </div>
      <div className="statistique">
      <h2 className="color">Nombre total de cours : {listeCours.length}</h2>
      <h2>Nombre total d'étudiants inscrits : {totalEtudiants}</h2>
      </div>
    </div>
  );
}
export default ListeCours