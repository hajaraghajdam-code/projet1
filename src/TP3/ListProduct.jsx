import "./ListProduct.css";
import Product from "./Product";
function ListProduct({ products }) {
  return (
    <div className="list-product">
      {products.map((produit, index) => (
        <Product
          key={index}
          title={produit.title}
          image={produit.image}
          description={produit.description}
          price={produit.price}
        />
      ))}
    </div>
  );
}

export default ListProduct;