function ListProduits(props) {
    const {RechercherProduit} = props;
  return (
    <div>
        {RechercherProduit.map((produit,index) => 
            <div key={index}>
                <p>Nom: {produit.nom}</p>
                <p>Prix: {produit.prix}</p>
            </div>
        )}
    </div>
  )
}
export default ListProduits
