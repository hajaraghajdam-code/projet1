import React,{useState} from "react";
import users from "./users";
function FormulaireConnexion() {
    const [nom,setNom] = useState("");
    const [motDePasse,setMotDePasse] = useState("");
    const [souviens,setSouviens] = useState(false);
    const [message, setMessage] = useState("");
    const handlerSubmit = (e) =>{
        e.preventDefault();
        if(!nom || !motDePasse){
            setMessage("Veuillez remplir tous les champs !")
            return;
        }
        if(motDePasse.length < 6){
            setMessage("Mot de passe trop court !")
            return;
        }
        const user = users.find((u) => u.nom === nom && u.motDePasse === motDePasse);
        if(user){
            setMessage(`Bienvenue, ${nom}! ${souviens ? "Vous serez connecté automatiquement laprochaine fois." : ""}`);
            setNom("");
            setMotDePasse("");
            setSouviens(false);
        }else{
            setMessage("Erreur : Nom d'utilisateur ou mot de passe incorrect !");
        }
    };
  return (
    <div>
        <form onSubmit={handlerSubmit}>
            <input type="text" value={nom} placeholder="Nom" onChange={(e)=>setNom(e.target.value)} />
            <input type="password" value={motDePasse} placeholder="Mot de passe" onChange={(e)=>setMotDePasse(e.target.value)} />
            <label>
                <input type="checkbox" placeholder="Se souvenir de moi" checked={souviens} onChange={(e)=> setSouviens(e.target.checked)}/>
            </label>
            <button type="submit">Connexion</button>
        </form>
        <p style={{ color: message.startsWith("Bienvenue") ? "green" : "red" }}>{message}</p>
    </div>
  );
}
export default FormulaireConnexion