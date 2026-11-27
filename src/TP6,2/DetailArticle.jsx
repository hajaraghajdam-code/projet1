import { Link, useParams } from "react-router-dom"
function DetailArticle({ListArticle}) {
  const {id} = useParams();//نجيبو id اللي كاين فـ URL
  const article = ListArticle.find((a)=>
    a.id === Number(id)
  );
  return (
    <div>
      <h2>Détail de l'article 🔍</h2>
      <p><strong>ID :</strong> {article.id}</p>
      <p><strong>Nom :</strong> {article.nom}</p>
      <p><strong>Prix :</strong> {article.prix} DH</p>
      <p><strong>Catégorie :</strong> {article.categorie}</p>
      <p><strong>Description :</strong> {article.description}</p>
      <Link to="/ListeArticles">← Retour à la liste</Link>
    </div>
  )
}
export default DetailArticle