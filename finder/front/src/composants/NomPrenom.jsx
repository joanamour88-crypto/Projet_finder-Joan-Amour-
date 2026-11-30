const nom = localStorage.getItem("nom");
const prenom = localStorage.getItem("prenom");

export default function NomPrenom() {
    return (
        <p>{nom}{prenom}</p>
    );
}