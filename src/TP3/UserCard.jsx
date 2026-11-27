function UserCard(props) {
    const { name, age, isStudent, address, styleCard, user} = props;
    const resultat = isStudent ? 'Étudiant':'nonÉtudiant';
    const {city,country} = address;
    const {id,prenom} = user
  return (
    <div style={styleCard}>
        <p>name: {name}</p>
        <p>age: {age}</p>
        <p>{resultat}</p>
        <p>city : {city} , country : {country}</p>
        <p>id : {id} , prenom : {prenom}</p>
    </div>
  );
}
export default UserCard