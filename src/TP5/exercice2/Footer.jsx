function Footer({ ListStagaires, selectedFiliere }) {
    const nombreTotal = ListStagaires.length;

    const nombreFiltre =
        selectedFiliere === "Toutes"
            ? nombreTotal
            : ListStagaires.filter(
                  (s) => s.filiere === selectedFiliere
              ).length;

    return (
        <footer>
            <h3>Statistiques</h3>

            <p>Nombre total de stagiaires : {nombreTotal}</p>

            <p>
                Nombre de stagiaires pour la filière{" "}
                {selectedFiliere} : {nombreFiltre}
            </p>
        </footer>
    );
}

export default Footer;