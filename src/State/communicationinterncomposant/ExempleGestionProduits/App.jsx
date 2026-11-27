import { useState } from "react";
import FormProduit from "./FormProduit";
import Filtrage from "./Filtrage";
import ListProduits from "./ListProduits";

function App() {
    const [Produits,setProduits] = useState([]);
    const [Recherche,setRecherche] = useState("");
    const AjouterProduit = (produit) => {
        setProduits([...Produits,produit])
    }

    const RechercherProduit = Produits.filter((Produit) => Produit.nom.toLowerCase()
                                      .includes(Recherche.toLowerCase()
        )
    );
  return (
    <div>
        <FormProduit AjouterProduit={AjouterProduit}/>
        <Filtrage setRecherche={setRecherche}/>
        <ListProduits RechercherProduit={RechercherProduit}/>
    </div>
  )
}
export default App
