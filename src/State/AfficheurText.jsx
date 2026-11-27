import React, {useState} from 'react'
function AfficheurText() {
    const[isVisible, setIsvisible]=useState(true)
    function toggle(){
        if(isVisible == true)
            setIsvisible(false)
        else
            setIsvisible(true)
        /*setIsvisible(!isVisible)*/
    }
  return (
    <div>
        <button onClick={toggle}>{isVisible ? "Masquer" : "Afficher"}</button>
        {isVisible && <h2>Bienvenu FUS205</h2>}
    </div>
  )
}
export default AfficheurText