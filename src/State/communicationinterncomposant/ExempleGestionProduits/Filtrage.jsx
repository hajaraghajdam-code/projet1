import React from 'react'

function Filtrage(props) {
    const {setRecherche} = props;
  return (
    <div>
            <input type='text' placeholder='Rechercher' onChange={(e)=>setRecherche(e.target.value)} />
    </div>
  )
}

export default Filtrage
