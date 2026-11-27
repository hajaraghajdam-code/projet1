import ArticleItem from "./ArticleItem"
function ListeArticles ({handleListAfficher,handleDelete}) {
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Prix</th>
                    <th>Catégorie</th>
                    <th>Détail</th>
                    <th>Supprimer</th>
                    <th>Modifier</th>
                </tr>
            </thead>
            <tbody>
                {handleListAfficher.map((a)=>
                    <ArticleItem key={a.id}
                                 Article = {a}
                                 handleDelete={handleDelete}
                    />
                )}
            </tbody>
        </table>
    </div>
  )
}
export default ListeArticles
