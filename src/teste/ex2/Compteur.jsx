import React, {useState} from 'react'
function Compteur() {
    const [count,setCount] = useState(0);
  return (
    <div>
        <p>{count}</p>
        <button onClick={()=>setCount(count+1)}>Incrémenter(+)</button>
        <button onClick={()=>setCount(count > 0 ? count-1 : 0)}>Décrémenter(-)</button>
        <button onClick={()=>setCount(0)}>Réinitialiser(Reset)</button>
        {count >= 10 && "Bravo!"}
    </div>
  )
}
export default Compteur
