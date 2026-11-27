import ProductItem from "../exercice/ProductItem"

function ResultatList({handleListAfficher}) {
  return (
    <div>
        <h3>List Produits</h3>
        {handleListAfficher === "" ? <p>Aucun produit</p> :
           <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Categorie</th>
                        <th>Prix</th>
                        <th>Quantire</th>
                    </tr>
                </thead>
                <tbody>
                    {handleListAfficher.map((p)=>
                        <ProductItem key={p.id}
                                     produit={p}
                        />
                    )}
                </tbody>
           </table>
        }
    </div>
  )
}
export default ResultatList