function Product({ title, image, description, price }) { 
  function ajouterAuPanier( ) { 
    alert(`Produit : ${title}\nPrix : ${price} DH`); 
  }; 
  return ( 
    <div className="product"> 
      <img src={image} alt={title} /> 
      <h3>{title}</h3> 
      <p>{description}</p> 
      <p className="price">{price} DH</p> 
      <button onClick={ajouterAuPanier}> 
        Ajouter au panier 
      </button> 
    </div> 
  ); 
} 
export default Product;