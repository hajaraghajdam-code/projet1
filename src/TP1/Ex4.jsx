function Ex4() {
  const estConnecte = true

  return (
    <div
      style={{
        color: estConnecte ? "green" : "gray"
      }}
    >
      {estConnecte
        ? "Bienvenue, utilisateur !"
        : "Veuillez vous connecter pour accéder au contenu."}
    </div>
  )
}

export default Ex4