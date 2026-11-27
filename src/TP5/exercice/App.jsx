import "./style.css";
import { useState } from "react";
import  produits  from "./data";

import Header from "./Header";
import ChercherBar from "./ChercherBar";
import ResultatList from "./ResultatList";
import FormulaireAjout from "./FormulaireAjout";
import Footer from "./Footer";

function App() {
  const [categorie, setCategorie] = useState("Toutes");
  const [listeProduits, setListeProduits] = useState(produits);

  function handleCategorieChange(categorieChoisie) {
    setCategorie(categorieChoisie);
  }

  function handleAddProduct(nouveauProduit) {
    const produitAvecId = {
      ...nouveauProduit,
      id: Date.now() //Date.now() كيعطينا رقم مبني على الوقت الحالي، باش يكون عند المنتج id.
    };

    setListeProduits([...listeProduits, produitAvecId]);
  }

  const produitsFiltres =
    categorie === "Toutes"
      ? listeProduits
      : listeProduits.filter(
          (p) => p.categorie === categorie
        );

  return (
    <div>
      <Header />

      <ChercherBar
        handleCategorieChange={handleCategorieChange}
      />

      <FormulaireAjout
        handleAddProduct={handleAddProduct}
      />

      <ResultatList
        produits={produitsFiltres}
        categorie={categorie}
      />

      <Footer produits={listeProduits} />
    </div>
  );
}

export default App