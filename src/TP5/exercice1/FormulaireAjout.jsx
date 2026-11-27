import { useState } from "react"

function FormulaireAjout({handlaAddProduit}) {
    const [nom,setNom] = useState("");
    const [categorie,setCategorie] = useState("Fruit");
    const [prix,setPrix] = useState("");
    const [quantite,setQuantite] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nom.trim() === "" || !categorie || !prix){
            alert("touts les champs sont obligatoire");
            return;
        };
        if (Number(prix)<0 || Number(quantite)<0 ){
            alert("Le prix et la quantité sont positif");
            return;
        };
        const neuveauProduit = {
            nom : nom,
            categorie : categorie,
            prix : Number(prix),
            quantite : Number(quantite)
        };
        handlaAddProduit(neuveauProduit);
        setNom("");
        setCategorie("");
        setPrix("");
        setQuantite("");
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" value={nom} placeholder="Nom" onChange={(e)=>setNom(e.target.value)}/>
            <select value={categorie} onChange={(e)=>setCategorie(e.target.value)}>
                <option value="Fruit">Fruit</option>
                <option value="Légume">Légume</option>
                <option value="Laitier">Laitier</option>
                <option value="Épicerie">Épicerie</option>
                <option value="Boisson">Boisson</option>
            </select>
            <input type="number" value={prix} placeholder="Prix" onChange={(e)=>setPrix(e.target.value)}/>
            <input type="number"  value={quantite} placeholder="Quantite" onChange={(e)=>setQuantite(e.target.value)}/>
            <button type="submit">Ajouter</button>
        </form>
    </div>
  )
}
export default FormulaireAjout