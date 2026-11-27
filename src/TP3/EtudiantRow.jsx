function EtudiantRow(props) {
    const{code, nom, moyenne}=props
    const classe = moyenne >= 15 ?"excellent":"normal";
  return (
    <tr className={classe}>
        <td>{code}</td>
        <td>{nom}</td>
        <td>{moyenne}</td>
    </tr>
  );
}
export default EtudiantRow