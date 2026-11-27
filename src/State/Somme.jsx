import React, {useState} from 'react'
function Somme() {
    const [a, setA]=useState('')
    const [b, setB]=useState('')
    const [error, setError]= useState('')
    const [resultat, setResultat]=useState(null)
    function Calculer()
    {
        setError('')
        if(a.trim()==="" || b.trim()==="")
        {
            setError('tous les champs sont obligatoires')
            return
        }
        if(isNaN(a.trim()) || isNaN(b.trim()))
        {
            setError('les champs doivent etre numérique!!!')
            return
        }
        setResultat(Number(a)+Number(b))
    }
  return (
    <div>
        saisir a : <input type='text' value={a} onChange={(e)=>setA(e.target.value)}></input><br />
        saisir b : <input type='text' value={b} onChange={(e)=>setB(e.target.value)}></input>
        <button onClick={Calculer}>Calculer</button>
        {error !== '' && <p style={{color:'red'}}>{error}</p>}
        {resultat !== null && <p>la somme est :{resultat}</p>}
    </div>
  )
}
export default Somme