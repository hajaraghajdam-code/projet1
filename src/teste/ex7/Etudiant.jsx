import React, { useState } from 'react'
import data from "./data"
function Etudiant(props) {
    const {code,nom,prenom,note1,note2,note3} = props;
    const [moyenne, setMoyenne] = useState(null);
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    const calculerMoyenne = () => {
        setMoyenne((note1+note2+note3)/3);
        setIsButtonDisabled(true);
    };
  return (
    <div style={{border:"2px solid pink" , backgroundColor:"pink" , padding:"10px" , margin:"10px"}}>
        <h4 style={{backgroundColor:"purple" , margin:"10px" , color:"wheat"}}>Etudiant: {nom}</h4>
        <p>Code : {code}</p>
        <p>Nom : {nom}</p>
        <p>Prenom : {prenom}</p>
        <p>notes : {note1} , {note2} , {note3}</p>
        <p>Moyenne : {moyenne !== null ? moyenne.toFixed(2) : "Cliquez pour calculer la moyenne"}</p>
        <button style={{backgroundColor:"purple" , margin:"10px" , color:"wheat"}} onClick={calculerMoyenne} disabled={isButtonDisabled}>
            {isButtonDisabled ? "Moyenne Calculée" : "Calculer la moyenne"}
        </button>
    </div>
  )
}

export default Etudiant
