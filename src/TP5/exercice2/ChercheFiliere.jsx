import filieres from "./filieres"
function ChercheFiliere({handleFiliereChange}) {
  return (
    <div>
        <select onChange={(e)=>handleFiliereChange(e.target.value)}>
            <option value="Toutes">Toutes les filières</option>
            {filieres.map((f)=>(
                <option key={f.id} value={f.nom}>{f.nom}</option>
            ))}
        </select>
    </div>
  )
}
export default ChercheFiliere