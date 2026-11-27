import { useState } from "react";
function FormulaireAjout({ handleAddProduct }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Fruit");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nom.trim() || prix === "" || quantite === "") {
      alert("Veuillez remplir tous les champs");
      return;
    }

    if (Number(prix) < 0 || Number(quantite) < 0) {
      alert("Prix et quantité doivent être positifs");
      return;
    }

    const nouveauProduit = {
      nom: nom,
      categorie: categorie,
      prix: Number(prix),
      quantite: Number(quantite)
    };

    handleAddProduct(nouveauProduit);

    setNom("");
    setCategorie("Fruit");
    setPrix("");
    setQuantite("");
  }

  return (
    <div className="formulaire">
      <h2>Ajouter un produit</h2>

      <form onSubmit={handleSubmit}>
        <label>Nom :</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
        />

        <label>Catégorie :</label>
        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
        >
          <option value="Fruit">Fruit</option>
          <option value="Légume">Légume</option>
          <option value="Laitier">Laitier</option>
          <option value="Épicerie">Épicerie</option>
          <option value="Boisson">Boisson</option>
        </select>

        <label>Prix :</label>
        <input
          type="number"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
        />

        <label>Quantité :</label>
        <input
          type="number"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
        />

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}
export default FormulaireAjout;