import React , {useState} from "react";
function AfficheurTexte() {
    const [isVisible,setIsVisible] = useState(false);
  return (
    <div>
        <button onClick={()=>setIsVisible(!isVisible)}>
            {isVisible ?"Masquer" : "Afficher"}
        </button>
        {isVisible && <p>Bonjour, React !</p>}
    </div>
  )
}
export default AfficheurTexte