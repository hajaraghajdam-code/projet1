function ChercherBar({ handleCategorieChange }) {
  return (
    <div className="chercher">
      <label>Choisir une catégorie :</label>

      <select onChange={(e) => handleCategorieChange(e.target.value)}>
        <option value="Toutes">Toutes les catégories</option>
        <option value="Fruit">Fruit</option>
        <option value="Légume">Légume</option>
        <option value="Laitier">Laitier</option>
        <option value="Épicerie">Épicerie</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}

export default ChercherBar;