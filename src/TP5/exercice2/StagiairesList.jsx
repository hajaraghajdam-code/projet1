import StagiaireItem from "./StagiaireItem"

function StagiairesList({handleListStagiaire}) {
  return (
    <div>
        <h3>List de stagiaires</h3>
        <table>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Prenom</th>
                    <th>Filiere</th>
                    <th>Telephone</th>
                    <th>DateNaissance</th>
                </tr>
            </thead>
            <tbody>
                {handleListStagiaire.length === 0 ? <p>Aucun stagiaire trouvé pour cette filière.</p> : 
                    handleListStagiaire.map((stg)=>
                        <StagiaireItem key={stg.id}
                                       stagiaire = {stg}
                        />
                    )
                }
            </tbody>
        </table>
        <p> le nombre total : {handleListStagiaire.length}</p>
    </div>
  )
}
export default StagiairesList