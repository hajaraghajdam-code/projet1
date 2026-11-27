function EtudiantLi(props) {
    const {nom,email}=props
  return (
    <div>
        <li>{nom} - {email}</li>
    </div>
  )
}
export default EtudiantLi