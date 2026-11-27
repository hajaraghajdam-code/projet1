function Ex2() {
  const fruits = ["Pomme", "Banane", "Orange", "Mangue"]

  return (
    <div>
      <h2>Liste des fruits</h2>

      <ul>
        {fruits.map((fruit) => (
          <li className="fruit">{fruit}</li>
        ))}
      </ul>
    </div>
  )
}

export default Ex2