import { useState } from "react";
import { Link, useParams } from "react-router-dom";
function ModifierArticle({ListArticle,handleModifierArticle}) {
    const {id} = useParams();
    const article = ListArticle.find((a) =>
        a.id === Number(id)
    );
    const [nom,setNom] = useState(article.nom);
    const [prix,setPrix] = useState(article.prix);
    const [categorie,setCategorie] = useState(article.categorie);
    const [description,setDescription] = useState(article.description);
    const handeleModifier = (e) => {
        e.preventDefault();
        const ArticleModifier = {
            id : article.id ,
            nom : nom ,
            prix : prix ,
            categorie : categorie ,
            description : description ,
        }
        handleModifierArticle(ArticleModifier)
    }
  return (
    <div>
        <form onSubmit={handeleModifier}>
            <label>Nom</label>
            <input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} />
            <label>Prix</label>
            <input type="number" value={prix} onChange={(e)=>setPrix(e.target.value)}/>
            <label>Catégorie</label>
            <select value={categorie} onChange={(e)=>setCategorie(e.target.value)}>
                <option value="Toutes">Choisir une categorie</option>
                <option value="Informatique">Informatique</option>
                <option value="Accessoires">Accessoires</option>
                <option value="Téléphone">Téléphone</option>
                <option value="RAM">RAM</option>
                <option value="CPU">CPU</option>
                <option value="GPU">GPU</option>
            </select>
            <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} />
            <button type='submit'>Modifier</button>
        </form>
        <Link to="/ListeArticles">← Retour à la liste</Link>
    </div>
  )
}
export default ModifierArticle