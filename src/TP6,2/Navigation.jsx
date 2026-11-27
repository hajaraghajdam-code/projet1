import { Link } from "react-router-dom"
function Navigation() {
  return (
    <div>
        <ul>
            <li>
                <Link to="/">Accueil</Link>
            </li>
            <li>
                <Link to="/AjouterArticle">Ajouter</Link>
            </li>
            <li>
                <Link to="/ListeArticles">Liste</Link>
            </li>
        </ul>
    </div>
  )
}
export default Navigation