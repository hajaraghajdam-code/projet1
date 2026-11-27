import React, {useState} from 'react'
function Calculette() {
    const [a, setA]=useState('')
    const [b, setB]=useState('')
    const [error, setError]= useState('')
    const [resultat, setResultat]=useState(null)
    const [operation, setOperation]=useState('+')
    function Calculer(){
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
        if(operation === '+')
        {
            setResultat(Number(a)+Number(b))
        }
        if(operation === '-')
        {
            setResultat(Number(a)-Number(b))
        }
        if(operation === '*')
        {
            setResultat(Number(a)*Number(b))
        }
        if(operation === '/')
        {
            setResultat(Number(a)/Number(b))
        }
    }
  return (
    <div style={{border:'100px solid #800020',backgroundColor:'pink',padding:'20px', margin:'20px'}}>
        saisir a : <input type='text' value={a} onChange={(e)=>setA(e.target.value)}></input><br />
        saisir b : <input type='text' value={b} onChange={(e)=>setB(e.target.value)}></input><br />
        opérateur: <select value={operation} onChange={(e)=>setOperation(e.target.value)}>
            <option value="+">Sommation +</option>
            <option value="-">Difference -</option>
            <option value="*">Multiplication *</option>
            <option value="/">Division /</option>
        </select>
        <button onClick={Calculer}>Calculer</button>
        {error !== '' && <p style={{color:'#800020'}}>{error}</p>}
        {resultat !== null && <p style={{color:'#800020', border:'2px solid pink', padding:'5px', margin:'30px' ,backgroundColor:'pink'}}>le resultat est : {resultat}</p>}
    </div>
  )
}
export default Calculette