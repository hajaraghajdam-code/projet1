import ProjetItem from "./ProjetItem";
function QuartierCard(props) {
    const {nom,consommation,panneauxSolaires, projets}=props;
    const autonomie = (panneauxSolaires / consommation) * 100;
    const style = panneauxSolaires > 100 ? "eco" :  consommation > 1000 ? "energyHigh" : "normal";
    const Nombrepanneaux = panneauxSolaires.length
  return (
    <div className={style}>
        <h2>{nom}</h2>
        <p>{consommation}</p>
        <p>{Nombrepanneaux}</p>
        <p>{autonomie}</p>
        <ul>
          {projets.length === 0 ? (
          <li>Aucun projet enregistré</li>):(
            projets.map((projet,index)=>
            <ProjetItem
                key={index}
                nom={projet.nom}
                type={projet.type}
                budget={projet.budget}
            />
          )
          )
          }
        </ul>
    </div>
  )
}
export default QuartierCard