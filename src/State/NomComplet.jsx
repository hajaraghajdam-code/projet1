import { useState } from "react"

function NomComplet() {
    const [nom, setNom]= useState('')
    const [prenom, setPrenom] = useState('')
  return (
    <div>
        saisir votre nom: <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)}/><br />
        saisir votre prenom: <input type="text" value={prenom} onChange={(e)=>setPrenom(e.target.value)}/><br />
        {(nom.trim()!=='' && prenom.trim()!=='' && <p>tu t'appelles {nom} {prenom}</p>)}
    </div>
  )
}
export default NomComplet