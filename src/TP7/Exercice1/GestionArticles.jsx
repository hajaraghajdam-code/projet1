import React, { useEffect, useState } from 'react'
import ArticleItem from './ArticleItem';

function GestionArticles() {
    const [articles,setArticles] = useState([]);
    const [loading,setLoding] = useState(true);
    const [error,setError] = useState("");
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => setArticles(data))
            .catch(() => setError("imposible de charger"))
            .finally(()=> setLoding(false))
    },[])
    if (error) return <p>{error}</p>;
    if (loading) return <p>chargement...</p>;
  return (
    <div>
        {articles.map((a)=>
           <ArticleItem key={a.id}
                        article={a}
           />
        )}
    </div>
  )
}
export default GestionArticles;