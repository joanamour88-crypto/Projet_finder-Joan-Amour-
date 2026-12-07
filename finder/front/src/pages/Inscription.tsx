import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../config.js";

// Palette : Lin #F7F4EF, Crème #EBE5DC, Charbon #2B2A29, Terracotta #C86D51, Vert sauge #7A8B7A
const labelClasse = "block text-sm font-medium text-[#2B2A29]";
const champClasse =
    "mt-1 block w-full rounded-md border-[#7A8B7A] bg-[#F7F4EF] text-[#2B2A29] shadow-sm focus:border-[#C86D51] focus:ring-[#C86D51] sm:text-sm";
const boutonClasse =
    "inline-flex w-full items-center justify-center rounded-md bg-[#C86D51] px-5 py-2.5 text-sm font-medium text-[#2B2A29] shadow-sm transition-colors hover:bg-[#d98163] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A8B7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBE5DC] disabled:opacity-60";

export default function Inscription() {
    const [nom, setNom] = useState<string>("");
    const [prenom, setPrenom] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [motDePasseClaire, setMotDePasse] = useState<string>("");
    const [chargement, setChargement] = useState<boolean>(false);
    const [erreur, setErreur] = useState<string | null>(null);
    const navigate = useNavigate();

    //////////////////////////////// ↓ verification email ↓ ////////////////////////////
    const [touche, setTouche] = useState<boolean>(false);
    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const afficherErreur = touche && !emailValide;

    //////////////////////////////// ↓ longueur mot de passe ↓ ////////////////////////////
    const [toucheMdp, setToucheMdp] = useState<boolean>(false);
    const long_min = 8;
    const mdpValide = motDePasseClaire.length >= long_min;
    const afficherErreurMdp = toucheMdp && !mdpValide;

    async function inscrire(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setErreur(null);
        setChargement(true);

        try {
            const reponse = await fetch(`${API}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nom, prenom, email, motDePasseClaire }),
            });

            if (!reponse.ok) {
                throw new Error("Erreur lors de l'inscription");
            }

            navigate("/connexion");
        } catch (erreur: any) {
            setErreur(erreur.message);
        } finally {
            setChargement(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F4EF]">
            <div className="mx-auto max-w-md p-6">
                <h1 className="mb-6 text-3xl font-bold text-[#2B2A29]">Inscription</h1>
                <form onSubmit={inscrire}>
                    <div className="mb-4">
                        <label htmlFor="nom" className={labelClasse}>
                            Nom
                        </label>
                        <input
                            type="text"
                            id="nom"
                            value={nom}
                            onChange={(e) => setNom(e.target.value)}
                            className={champClasse}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="prenom" className={labelClasse}>
                            Prénoms
                        </label>
                        <input
                            type="text"
                            id="prenom"
                            value={prenom}
                            onChange={(e) => setPrenom(e.target.value)}
                            className={champClasse}
                        />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className={labelClasse}>
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => setTouche(true)}
                            className={`${champClasse} ${afficherErreur ? "border-red-500" : ""}`}
                        />
                        {afficherErreur && (
                            <p className="text-red-500 text-sm mt-1">
                            Veuillez entrer une adresse email valide.
                            </p>
                        )}
                    </div>
                    <div className="mb-4">
                        <label htmlFor="motDePasse" className={labelClasse}>
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            id="motDePasse"
                            value={motDePasseClaire}
                            onChange={(e) => setMotDePasse(e.target.value)}
                            onBlur={() => setToucheMdp(true)}
                            className={`${champClasse} ${afficherErreurMdp ? "border-red-500" : ""}`}
                        />
                        {afficherErreurMdp && (
                            <p className="text-red-500 text-sm mt-1">
                            Le mot de passe doit contenir au moins {long_min} caractères.
                            </p>
                        )}
                    </div>
                    {erreur && (
                        <div className="mb-4 text-red-500">{erreur}</div>
                    )}
                    <button
                        type="submit"
                        disabled={chargement}
                        className={boutonClasse}
                    >
                        {chargement ? "Inscription en cours..." : "S'inscrire"}
                    </button>
                </form>
            </div>
        </div>
    );

}