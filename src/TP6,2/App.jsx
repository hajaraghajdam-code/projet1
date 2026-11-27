import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./Home";
import Navigation from "./Navigation";
import AjouterArticle from "./AjouterArticle";
import ListeArticles from "./ListeArticles";
import ChercheBar from "./ChercheBar";
import DetailArticle from "./DetailArticle";
import { useState } from "react";
import Articles from "./data";
import ModifierArticle from "./ModifierArticle";

function App() {
    const [ListArticle,setListArticle] = useState(Articles);
    const [categorie,setCategorie] = useState("Toutes");
    const handlAddArticle = (nouveuArticle) => {
        const ArticleAvecId = {
            ...nouveuArticle, id: Date.now()
        };
        setListArticle([...ListArticle,ArticleAvecId])
    };
    const handleCategorie = (categoriechoisir) => {
        setCategorie(categoriechoisir)
    }
    const handleListAfficher = 
        categorie === "Toutes" ? 
        ListArticle : 
        ListArticle.filter((article)=>
            article.categorie == categorie
        )
    const handleDelete = (id) => {
        setListArticle (ListArticle.filter((article) => article.id !== id))
    }
    const handleModifierArticle = (ArticleModifier) => {
        setListArticle(
            ListArticle.map((article) =>
                article.id === ArticleModifier.id
                    ? ArticleModifier
                    : article
            )
        );
    };
  return (
    <div>
        <BrowserRouter>
            <Navigation/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/AjouterArticle" element={<AjouterArticle handlAddArticle = {handlAddArticle} />}/>
                <Route path="/ChercheBar" element={<ChercheBar handleCategorie = {handleCategorie} />}/>
                <Route path="/ListeArticles" element={<ListeArticles handleListAfficher = {handleListAfficher}
                                                                     handleDelete = {handleDelete}
                />}/>
                <Route path="/DetailArticle/:id" element={<DetailArticle ListArticle={ListArticle}/>}/>
                <Route path="/ModifierArticle/:id" element={<ModifierArticle ListArticle={ListArticle} handleModifierArticle={handleModifierArticle} />}/>
            </Routes>
        </BrowserRouter>
    </div>
  )
}
export default App
