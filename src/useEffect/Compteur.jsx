import React, { useState } from 'react'
import { useEffect } from 'react'
function Compteur() {
    const [Compteur,setCompteur] = useState(0)
    useEffect(() => {
        document.title = 'compteur :' +Compteur
        if (Compteur == 10){
            document.body.style.backgroundColor = 'red'
        }
        return () => {
            document.body.style.backgroundColor = 'white'
        }
    })
  return (
    <div>
        compteur : {Compteur}
        <button onClick={()=> setCompteur(Compteur+2)}>+</button>
    </div>
  )
}

export default Compteur
