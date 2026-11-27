import React, { Component } from "react";
import ProjetCard from "./ProjetCard"
class ListeProjets extends Component {
  render() {
    const {listeProjets}=this.props
    const Budgettotal = listeProjets.reduce((total,projet)=>total+projet.length,0);
    return (
      <div>
        <div>
          {listeProjets.map(projet=>(
            <ProjetCard
            key={projet.code}
            titre={projet.titre}
            code={projet.code}
            budget={projet.budget}
            equipe={projet.equipe}
            />
          )
          )}
        </div>
        <div>
          <h2>Budget total de tous les projets : {Budgettotal}</h2>
        </div>
      </div>
    )
  }
}
export default ListeProjets