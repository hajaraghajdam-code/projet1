function ProductItem({produit}) {
  return (
    <div>
        <tr>
            <td>{produit.nom}</td>
            <td>{produit.categorie}</td>
            <td>{produit.prix}</td>
            <td>{produit.quantite}</td>
            <td>{produit.prix * produit.quantite}</td>
        </tr>
    </div>
  )
}
export default ProductItem