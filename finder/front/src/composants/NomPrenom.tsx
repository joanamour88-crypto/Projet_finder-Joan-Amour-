const nom = localStorage.getItem("nom");
const prenom = localStorage.getItem("prenom");

export default function NomPrenom() {
    return (
        <p className="text-[#F7F4EF]">{nom} {prenom}</p>
    );
}