function ProjetItem(props) {
    const{nom,type,budget}=props;
  return (
    <div>
        <li>{nom} - {type} - {budget} </li>
    </div>
  )
}
export default ProjetItem