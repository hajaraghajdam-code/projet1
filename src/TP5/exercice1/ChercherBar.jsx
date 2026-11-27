function ChercherBar({handleCategorie}) {
  return (
    <div>
      <select onChange={(e)=>handleCategorie(e.target.value)}>
          <option value="Toutes">Toutes les categorie</option>
          <option value="Fruit">Fruit</option>
          <option value="Légume">Légume</option>
          <option value="Laitier">Laitier</option>
          <option value="Épicerie">Épicerie</option>
          <option value="Boisson">Boisson</option>
      </select>
    </div>
  )
}
export default ChercherBar