import React, {useState} from 'react';
function SuiviClics() {
    const [clicksButton1,setClicksButton1] = useState(0);
    const [clicksButton2,setClicksButton2] = useState(0);
    const total = clicksButton1 + clicksButton2;
  return (
    <div>
        <p>{clicksButton1}</p>
        <p>{clicksButton2}</p>
        <button onClick={()=>setClicksButton1(clicksButton1+1)}>Bouton 1</button>
        <button onClick={()=>setClicksButton2(clicksButton2+1)}>Bouton 2</button>
        <p>le nombre total de clics de bouton 1: {clicksButton1 >= 0 ? clicksButton1: 0}</p>
        <p>le nombre total de clics de bouton 2: {clicksButton2 >= 0 ? clicksButton2 : 0}</p>
        <p style={{color: total > 10 ? "pink" : "red"}}>le total général des clics: {total}</p>
    </div>
  )
}
export default SuiviClics