function Footer({ produits }) {
  const nombreTotal = produits.length;

  const quantiteTotale = produits.reduce(
    (total, p) => total + p.quantite,
    0
  );

  const valeurTotale = produits.reduce(
    (total, p) => total + p.prix * p.quantite,
    0
  );
  return (
    <footer>
      <h2>Statistiques du stock</h2>
      <p>Nombre total de produits : {nombreTotal}</p>
      <p>Quantité totale : {quantiteTotale}</p>
      <p>Valeur totale du stock : {valeurTotale.toFixed(2)} DH</p>
    </footer>
  );
}

export default Footer;
