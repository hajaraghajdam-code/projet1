function ChercheBar({handleCategorie}) {
  return (
    <div>
        <select onChange={(e)=>handleCategorie(e.target.value)}>
            <option value="Toutes">Choisir une categorie</option>
            <option value="Informatique">Informatique</option>
            <option value="Accessoires">Accessoires</option>
            <option value="Téléphone">Téléphone</option>
            <option value="RAM">RAM</option>
            <option value="CPU">CPU</option>
            <option value="GPU">GPU</option>
        </select>
    </div>
  )
}

export default ChercheBar
