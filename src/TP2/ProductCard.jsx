import "./ProductCard.css";
import image from "./image.webp";
function ProductCard(){
    const prix = 250
    const x = prix>200 ? "premium" : "standard"
    const styleTitre = {color:'yellow' , fontSize:'24px'}
    const ch = 'bonjour'.toUpperCase()
    const obj = {a:1 , b:2}
    const {a,b} = obj
    return (
        <div className="card">
            <img src={image} alt="Product" />
            <h2 style={styleTitre}>image soleil</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam tenetur voluptate rem excepturi autem perferendis expedita fugiat soluta harum eveniet ipsam, nihil nisi voluptatem vero in molestias omnis, itaque quaerat!</p>
            <h3>prix:{prix}DH</h3>
            <h3>prix TTC:{(prix * 1.2).toFixed(2)}DH</h3>
            <h4>{x}</h4>
            <p>{ch}</p>
            <p>a = {a} , b = {b}</p>
            <button>Ajouter au panier</button>
        </div>
    )
}
export default ProductCard;