import EtudiantRow from "./EtudiantRow";
function TableEtudiants({ listeEtudiants }) {
  // 1. Calculer la moyenne générale
  const somme = listeEtudiants.reduce(
    (total, etudiant) => total + etudiant.moyenne,
    0
  );

  const moyenneGenerale =
    listeEtudiants.length > 0 ? somme / listeEtudiants.length : 0;

  // 2. Nombre d'étudiants ayant la moyenne >= 10
  const nombreReussite = listeEtudiants.filter((etudiant) => 
     etudiant.moyenne >= 10).length;

  // 3. Pourcentage de réussite
  const pourcentageReussite =
    listeEtudiants.length > 0
      ? (nombreReussite / listeEtudiants.length) * 100
      : 0;

  return (
    <div className="table-container">
      <h2>Liste des étudiants</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Nom</th>
            <th>Moyenne</th>
          </tr>
        </thead>
        <tbody>
          {listeEtudiants.map((etudiant) => (
            <EtudiantRow
              key={etudiant.code}
              code={etudiant.code}
              nom={etudiant.nom}
              moyenne={etudiant.moyenne}
            />
          ))}
        </tbody>
      </table>
      <div className="statistiques">
        <h3>Statistiques du groupe</h3>
        <p>
          Moyenne générale : {moyenneGenerale.toFixed(2)}
        </p>
        <p>
          Nombre d'étudiants ayant la moyenne : {nombreReussite}
        </p>
        <p>
          Pourcentage de réussite : {pourcentageReussite.toFixed(2)} %
        </p>
      </div>
    </div>
  );
}

export default TableEtudiants;
