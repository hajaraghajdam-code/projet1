import React, { useState } from 'react'
import produits from './data';

import Header from './Header';
import FormulaireAjout from './FormulaireAjout';
import ChercherBar from './ChercherBar';
import ResultatList from './ResultatList';

function App() {
    const [categorie,setCategorie] = useState("Toutes");
    const [ListProduit, setListProduit] = useState(produits);
    const handlaAddProduit = (neuveauProduit) => {
        const ajouterId = {
            ...neuveauProduit, id: Date.now()
        };
        setListProduit([...ListProduit,ajouterId])
    }
    const handleCategorie = (categorieChoix) => {
        setCategorie(categorieChoix)
    };
    const handleListAfficher =
        categorie === "Toutes" ?
        ListProduit : 
        ListProduit.filter((p)=>
            p.categorie == categorie
        )
  return (
    <div>
        <Header/>
        <FormulaireAjout handlaAddProduit = {handlaAddProduit}/>
        <ChercherBar handleCategorie = {handleCategorie} />
        <ResultatList handleListAfficher = {handleListAfficher}/>
    </div>
  )
}

export default App
