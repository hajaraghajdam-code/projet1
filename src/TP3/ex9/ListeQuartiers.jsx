import QuartierCard from "./QuartierCard";
function ListeQuartiers(props){
    const {quartiers}=props;
    const consommationTotal= quartiers.reduce((total,quartier)=>(total+quartier.consommation,0));
    const totalPanneaux=quartiers.reduce((total,quartier)=>(total+quartier.panneauxSolaires,0));
    const BudgetTotal=projets.reduce((total,projet)=>(total+projet.budget,0));
    return(
        <div>
            <div>
            <h2>Liste des Quartiers</h2>
            {quartiers.map(quartier=>
                <QuartierCard
                    key={quartier.id}
                    nom={quartier.nom}
                    consommation={quartier.consommation}
                    panneauxSolaires={quartier.panneauxSolaires}
                    projets={quartier.projets}
                />
            )}
            </div>
            <div>
                <p>Consommation total de la ville : {consommationTotal}</p>
                <p>Nombre total de panneaux solaires : {totalPanneaux}</p>
                <p>Budget total de tous les projets : {BudgetTotal}</p>
            </div>
        </div>
    )
}
export default ListeQuartiers;