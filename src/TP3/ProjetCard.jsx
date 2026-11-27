import React, { Component } from "react";
import MembreEquipe from "./MembreEquipe"
class ProjetCard extends Component {
  render() {
    const {code, titre, budget, equipe}=this.props
    const classe =  budget >= 15000 ? "grandBudget" : "petitBudget";
    return (
      <div className={classe}>
        <h2>{titre}</h2>
        <p>{code}</p>
        <p>{budget}</p>
        <ul>
            {equipe.length === 0 ? (
                <li>Aucun membre dans l'équipe</li>
            ) : (
                equipe.map((eq,index)=> (
                <MembreEquipe
                    key={index}
                    nom={eq.nom}
                    role={eq.role}
                />
                ))
            )}
        </ul>
      </div>
    )
  }
}
export default ProjetCard