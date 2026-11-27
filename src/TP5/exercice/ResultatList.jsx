import ProductItem from "./ProductItem";
function ResultatList({ produits, categorie }) {
  return (
    <div className="resultat">
      <h2>Liste des produits</h2>
      {produits.length === 0 ? (
        <p>Aucun produit trouvé pour cette catégorie.</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Prix unitaire</th>
                <th>Quantité</th>
                <th>Valeur totale</th>
              </tr>
            </thead>

            <tbody>
              {produits.map((p) => (
                <ProductItem key={p.id} 
                             produit={p} 
                />//خدي p وصيفطيه لـ ProductItem، وسميه تما produit.
              ))}
            </tbody>
          </table>
          <p>Nombre total affiché : {produits.length}</p>
        </>
      )}
    </div>
  );
}
export default ResultatList;