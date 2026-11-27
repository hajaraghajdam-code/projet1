import React, { useState } from 'react'

function AjouterArticle({handlAddArticle}) {
    const [nom,setNom] = useState("");
    const [prix,setPrix] = useState("");
    const [categorie,setCategorie] = useState("");
    const [description,setDescription] = useState("");
    const handlSubmit = (e) => {
        e.preventDefault();
        if(!nom.trim() || !prix.trim() ||!description.trim()){
            alert('tous les champs sont obligatiore !!')
        };
        const nouveuArticle = {
            nom : nom,
            prix : prix,
            categorie : categorie,
            description : description,
        };
        handlAddArticle(nouveuArticle);
        setNom("");
        setPrix("");
        setCategorie("");
        setDescription("");
    }
  return (
    <div>
        <form onSubmit={handlSubmit}>
            <label>Nom</label>
            <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} />
            <label>Prix</label>
            <input type="number" value={prix} onChange={(e)=>setPrix(e.target.value)}/>
            <label>Catégorie</label>
            <select value={categorie} onChange={(e)=>setCategorie(e.target.value)}>
                <option value="Toutes">Choisir une categorie</option>
                <option value="Informatique">Informatique</option>
                <option value="Accessoires">Accessoires</option>
                <option value="Téléphone">Téléphone</option>
                <option value="RAM">RAM</option>
                <option value="CPU">CPU</option>
                <option value="GPU">GPU</option>
            </select>
            <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} />
            <button type='submit'>Ajouter</button>
        </form>
    </div>
  )
}
export default AjouterArticle