import React, { useState } from "react";
function FormulaireUtilisateur() {
    const [nom, setNom] = useState("");
    const [prenom, setPrenom] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [submitted, setSubmitted] = useState(null);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nom || !prenom || !email || !age || !email.includes("@")) {
            alert("Formulaire invalide !");
        return;
        }
        setSubmitted({ nom, prenom, email, age });
        setNom("");
        setPrenom("");
        setEmail("");
        setAge("");
    };
return (
    <div>
        <form onSubmit={handleSubmit}>
            <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
            <input placeholder="Prénom" value={prenom} onChange={(e) =>setPrenom(e.target.value)} />
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="number" placeholder="Âge" value={age} onChange={(e) => setAge(e.target.value)} />
            <button type="submit">Envoyer</button>
        </form>
        {submitted && (
        <div>
            <h4>Valeurs saisies :</h4>
            <p>Nom : {submitted.nom}</p>
            <p>Prénom : {submitted.prenom}</p>
            <p>Email : {submitted.email}</p>
            <p>Âge : {submitted.age}</p>
        </div>
        )}
    </div>
);
}
export default FormulaireUtilisateur;