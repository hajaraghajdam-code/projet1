import React, { useState } from 'react'

function FormProduit(props) {
    const {AjouterProduit} = props
    const [nom,setNom] = useState("");
    const [prix,setPrix] = useState("");
    const handleSubmit =(e)=>{
        e.preventDefault();
        if(!nom || !prix){
            alert("tous les champ sont rempli !!!");
            return;
        }
        if(prix <= 500){
            alert('Error!!');
            return;
        }
        const Produit = {
            nom: nom,
            prix: prix,
        }
        AjouterProduit(Produit)
        setNom("");
        setPrix("");
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input value={nom} placeholder='Nom' onChange={(e)=>setNom(e.target.value)}/>
            <input value={prix} placeholder='Prix' onChange={(e)=>setPrix(e.target.value)}/>
            <button type='submit'>Ajouter</button>
        </form>
    </div>
  )
}

export default FormProduit
