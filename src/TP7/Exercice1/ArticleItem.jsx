import React from 'react'

function ArticleItem({article,DetailArticle}) {
  return (
    <ul>
        <li>{article.title}</li>
        <li>{article.body}</li>
        <Link to={`/DetailArticle/${article.id}`}>Detaile</Link>
    </ul>
  )
}
export default ArticleItem