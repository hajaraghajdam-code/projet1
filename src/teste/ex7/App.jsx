import Etudiants from "./Etudiants";
import data from "./data";
function App() {
  return (
    <div style={{backgroundColor: "beige" , padding:"10px" , margin:"30px"}}>
        <h1>Application de Gestion des Étudiants</h1>
        <Etudiants data={data}/>
    </div>
  )
}

export default App
