import "./ProductList.css";
function ProductList(props) {
    const {produits} = props
    {/*const produits = props.produits*/}
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prix</th>
                    <th>Disponible</th>
                    <th>Description</th>
                </tr>
            </thead>
            <tbody>
                {produits.map(produit =>{
                    const Disponible = produit.disponible ?"oui" : "Nom" ;
                    {/*إلا كان عندك const داخل map() ➜ استعملي {} و return*/}
                    {/*return باش نرجعو JSX ديال كل سطر*/}
                    return(
                    <tr key={produit.id}>
                        <td>{produit.name}</td>
                        <td>{produit.price}</td>
                        <td>{Disponible}</td>
                        <td>{produit.description}</td>
                    </tr>
                )}
                )}
            </tbody>
        </table>
    </div>
  );
}
export default ProductList
