function ProductItem({ produit }) {
  return (
    <tr>
      <td>{produit.nom}</td>
      <td>{produit.categorie}</td>
      <td>{produit.prix} DH</td>
      <td>{produit.quantite}</td>
      <td>{produit.prix * produit.quantite} DH</td>
    </tr>
  );
}
export default ProductItem
