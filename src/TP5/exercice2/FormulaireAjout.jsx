import { useState } from "react"

function FormulaireAjout({handleAddStagiaire}) {
    const [nom,setNom] = useState("");
    const [prenom,setPrenom] = useState("");
    const [filiere,setFiliere] = useState("FUS");
    const [telephone,setTelephone] = useState("");
    const [dateNaissance,setDateNaissance] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nom.trim() || !prenom.trim() || !filiere || !telephone || !dateNaissance){
            alert("Tous les champs sont obligatoire");
            return;
        };
        const nouveauStagiaire = {
            nom : nom ,
            prenom : prenom ,
            filiere : filiere ,
            telephone : telephone ,
            dateNaissance : dateNaissance,
        };
        handleAddStagiaire(nouveauStagiaire);
        setNom("");
        setPrenom("");
        setFiliere("FUS");
        setTelephone("");
        setDateNaissance("");
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>nom</label>
            <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)}/>
            <label>prenom</label>
            <input type="text" value={prenom} onChange={(e)=>setPrenom(e.target.value)}/>
            <label>filiere</label>
            <select value={filiere} onChange={(e)=>setFiliere(e.target.value)}>
                <option value="FUS">FUS</option>
                <option value="CYBER SECURITE">CYBER SECURITE</option>
                <option value="SYSTEME RESEAU">SYSTEME RESEAU</option>
                <option value="DEV WEB">DEV WEB</option>
            </select>
            <label>telephone</label>
            <input type="number" value={telephone} onChange={(e)=>setTelephone(e.target.value)}/>
            <label>dateNaissance</label>
            <input type="date" value={dateNaissance} onChange={(e)=>setDateNaissance(e.target.value)}/>
            <button type="submit">Ajouter</button>
        </form>
    </div>
  )
}
export default FormulaireAjout