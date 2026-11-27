import { Link } from "react-router-dom"
function ArticleItem({Article,handleDelete,}) {
  return (
    <tr>
        <td>{Article.nom}</td>
        <td>{Article.prix}</td>
        <td>{Article.categorie}</td>
        <td>
            <Link to={`/DetailArticle/${Article.id}`}>Detaile</Link>
        </td>
        <td>
          <button onClick={()=>handleDelete(Article.id)}>Supprimer</button>
        </td>
        <td>
          <Link to={`/ModifierArticle/${Article.id}`}>Modifier</Link>
        </td>
    </tr>
  )
}
export default ArticleItem