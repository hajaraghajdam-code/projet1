import { useState } from "react"
import stagiaires from "./stagiaires";

import Header from "./Header";
import FormulaireAjout from "./FormulaireAjout";
import ChercheFiliere from "./ChercheFiliere";
import StagiairesList from "./StagiairesList";
import Footer from "./Footer";

function App() {
    const [ListStagaires,setListStagaires] = useState(stagiaires);
    const [selectedFiliere,setSelectedFiliere] = useState("Toutes");
    const handleAddStagiaire = (nouveauStagiaire) => {
        const stagiairAvecId = {
            ...nouveauStagiaire,id:Date.now()
        }
        setListStagaires([...ListStagaires,stagiairAvecId])
    };
    const handleFiliereChange = (filiereChoisie) => {
        setSelectedFiliere(filiereChoisie)
    };
    const handleListStagiaire =
        selectedFiliere === "Toutes" ? 
        ListStagaires : 
        ListStagaires.filter((s)=>
            s.filiere === selectedFiliere
        )
  return (
    <div>
        <Header/>
        <FormulaireAjout handleAddStagiaire = {handleAddStagiaire} />
        <ChercheFiliere handleFiliereChange = {handleFiliereChange} />
        <StagiairesList handleListStagiaire = {handleListStagiaire} />
        <Footer ListStagaires={ListStagaires} 
                selectedFiliere={selectedFiliere}
        />
    </div>
  )
}
export default App