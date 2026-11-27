/*import UserCard from "./UserCard";
function App() {
    const name = 'hajar'
    const age = 19
    const isStudent = true
    const address = {city:"Marrakech",country:"Maroc"}
    const user = {id:2,prenom:"aghajdam"}
    const styleCard = {border:"1px solid black",backgroundColor:"pink",padding:'10px',margin:'20px'}
  return (
    <div>
        <UserCard name = {name} age = {age} isStudent = {isStudent} address = {address} user = {user} styleCard = {styleCard}></UserCard>
    </div>
  )
}
export default App*/

/*import ProductList from "./ProductList";
function App() {
    const produits = [
            { id: 1, name: "Ordinateur", price: 1200, disponible: true, description: "Un ordinateur portableperformant." },
            { id: 2, name: "Clavier", price: 50, disponible: true, description: "Clavier mécanique avecrétroéclairage." },
            { id: 3, name: "Souris", price: 30, disponible: false, description: "Souris sans fil ergonomique." }
    ];
    return(
        <div>
            <ProductList produits = {produits}></ProductList>
        </div>
    )
}
export default App*/

/*import Card from "./Card";
function App(){
    function afficher(){
        alert("Rebonjour")
    }
    return(
        <div>
            <Card title="Présentation">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea impedit nobis dolore dolorum, ad, odit enim alias nostrum quo nihil modi. Eos, sit rerum impedit vitae nostrum sapiente error libero!</p>
            </Card>
            <Card title="Liste">
                <ul>
                    <li>Liste1</li>
                    <li>Liste2</li>
                </ul>
            </Card>
            <Card title="Alerte">
                <button onClick={afficher}>Supprimer</button>
            </Card>
        </div>
    )
}
export default App*/

/*import Product from "./Product";
function App(){
    const title = "Ordinateur"
    const price = 2500
    const description = "PC portable hautes performances pour le gaming et le multimédia"
    return(
        <div>
            <Product title={title} price={price} description={description}></Product>
        </div>
    )
}
export default App*/

/*import ListProduct from "./ListProduct";
function App(){
    const products = [
        {
            title: "Ordinateur Portable Gamer",
            image: "/images/pc1.jpg",
            description: "PC portable hautes performances pour le gaming et le multimédia.",
            price: 12000
        },
        {
            title: "Ordinateur de Bureau",
            image: "/images/pc2.jpg",
            description: "PC de bureau puissant pour le travail et les jeux.",
            price: 8500
        },
        {
            title: "Ultrabook",
            image: "/images/pc3.jpg",
            description: "Ordinateur léger et rapide, idéal pour les déplacements",
            price: 9500
        },
        {
            title: "Station de Travail",
            image: "/images/pc4.jpg",
            description: "PC performant pour le montage vidéo et le graphisme",
            price: 15000
        }
    ]
    return(
        <div>
            <ListProduct products={products}></ListProduct>
        </div>
    )
}
export default App*/

import React, { Component } from 'react';
import UserProfile from './UserProfile';
import users from './users';


export default class App extends Component {
  render() {
    return (
      <div>
        {users.map((user,index)=>
            <UserProfile
            key={index}
            name={user.name}
            age={user.age}
            email={user.email}
            isStudent={user.isStudent}
            />
        )}
      </div>
    )
  }
}

/*import groupeInfo from "./data";
import TableEtudiants from "./TableEtudiants";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>{groupeInfo.nomGroupe}</h1>

      <p>
        <strong>Filière :</strong> {groupeInfo.filiere}
      </p>

      <div className="responsable">
        <h2>Informations du responsable</h2>

        <p>
          <strong>Nom :</strong> {groupeInfo.responsable.nom}
        </p>

        <p>
          <strong>Module :</strong> {groupeInfo.responsable.module}
        </p>

        <p>
          <strong>Email :</strong> {groupeInfo.responsable.email}
        </p>
      </div>

      <TableEtudiants listeEtudiants={groupeInfo.listeEtudiants} />
    </div>
  );
}

export default App*/

/*import { coursInfo } from "./data.jsx";
import ListeCours from "./ListeCours";
import "./App.css";
function App() {
  return (
    <div>
        <h1>{coursInfo.nomCentre}</h1>
        <h2>Informations du responsable</h2>
        <p>
          <strong>Nom :</strong> {coursInfo.responsable.nom}
        </p>
        <p>
          <strong>email :</strong> {coursInfo.responsable.email}
        </p>
        <ListeCours listeCours={coursInfo.listeCours} />
    </div>
  )
}
export default App*/

/*import React, { Component } from "react";
import { projetsInfo } from "./data.jsx";
import ListeProjets from "./ListeProjets";

class App extends Component {
  render() {
    return (
      <div>
        <h1>{projetsInfo.entreprise}</h1>
        <h2>Responsable</h2>
        <p>nom: {projetsInfo.responsable.nom}</p>
        <p>email: {projetsInfo.responsable.email}</p>
        <ListeProjets listeProjets={projetsInfo.listeProjets}/>
      </div>
    );
  }
}
export default App*/