import { Component } from "react";
class Menu extends Component {
    render() {
        const plats = [
            { id: 1, nom: "Salade", prix: 30 },
            { id: 2, nom: "Tajine", prix: 80 },
            { id: 3, nom: "Couscous", prix: 70 },
            { id: 4, nom: "Glace", prix: 25 }
        ];

        return (
            <div className="menu">
                <h1>Notre menu</h1>

                <ul className="list">
                    {plats.map((plat) => (
                        <li key={plat.id}>
                            {plat.nom} - {plat.prix} DH{" "}
                            {plat.prix > 50 ? "⭐" : null}
                        </li>
                    ))}
                </ul>

                <p>Nombre de plats : {plats.length}</p>
            </div>
        );
    }
}

export default Menu;

