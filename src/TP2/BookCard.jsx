import { Component } from "react";
import './BookCard.css';
class BookCard extends Component {
    render() {
        const livre = {
            titre: "Le Petit Prince",
            auteur: "Antoine de Saint-Exupéry",
            annee: 1943,
            prix: 60,
            genres: ["Conte", "Roman", "Philosophie"]
        };
        const {titre, auteur, annee, prix, genres} = livre;
        const livreSolde = {...livre, prix: 40};
        const tousLesGenres = [...genres,"Jeunesse"];
        return (
            <div className="book">
                <h2>{titre}</h2>
                <p>{auteur}</p>
                <p>Publié en {annee} par {auteur}</p>
                <p>le prix normal: {prix}</p>
                <p>le prix après une réduction de 20 % : {prix * 0.8} DH</p>
                <p>{prix > 50 ? "Livre cher" : "Livre abordable"}</p>
                <ul>
                    {
                        genres.map((genre)=>
                            <li key={genre}>{genre}</li>
                        )
                    }
                </ul>
                <p>{annee < 1950 && "Classique"}</p>
                <p>{livreSolde.prix} DH</p>
                {/*ila bina n3rdo objet (livreSolde) kaml kandiro JSON.stringify*/}
                <p>{JSON.stringify(livreSolde)}</p>
                <ul>
                    {tousLesGenres.map((genre)=>
                        <li key={genre}>{genre}</li>
                    )}
                </ul>
                
            </div>
        );
    }
}      
export default BookCard;