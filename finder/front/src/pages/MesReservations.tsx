import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../config.js";
import { getJeton } from "../auth.js";
import type { Reservation } from "../types.js";

// Palette : Lin #F7F4EF, Crème #EBE5DC, Charbon #2B2A29, Terracotta #C86D51, Vert sauge #7A8B7A
const carteClasse =
    "rounded-md border border-[#7A8B7A] bg-[#EBE5DC] p-4 shadow-sm";
const statutClasse =
    "inline-block rounded-full bg-[#7A8B7A] px-3 py-1 text-xs font-medium text-[#F7F4EF]";

export default function MesReservations() {
    const [mesReservation, setmesReservations] = useState<Reservation[]>([]);
    const [chargement, setChargement] = useState<boolean>(false);
    const [erreur, setErreur] = useState<string | null>(null);
    const [version, setVersion] = useState<number>(0);

    const navigate = useNavigate();

    ///////////////////////// ↓ permet de formater la date en dd-mm-YYYY ↓ //////////////////
    const formatDate = (date: string | null | undefined): string => {
        if (!date) return "";
        const [annee, mois, jour] = date.slice(0, 10).split("-");
        return `${jour}-${mois}-${annee}`;
    };
    ///////////////////////// ↑ ---------------------------------------- ↑ //////////////////

    useEffect(() => {
        async function charger(): Promise<void> {
            const jeton = getJeton();

            if(!jeton){
                navigate("/connexion")
                return;
            }

            try {
                const reponse = await fetch(`${API}/reservations/mine`, {
                    headers: { Authorization: `Bearer ${jeton}` },
                });

                if (reponse.status === 401) {
                    supprimerJeton();
                    navigate("/connexion");
                    return;
                }

                if (!reponse.ok) {
                    throw new Error("Impossible de charger vos réservations.");
                }

                setmesReservations((await reponse.json()) as Reservation[]);
            } catch (e: any) {
                setErreur(e.message || "Service indisponible, réessayez plus tard.");
            } finally {
                setChargement(false);
            }
        }
        charger();
    }, [navigate, version]);

    async function annulerReservation(id: Reservation["id"]): Promise<void> {
        if (!window.confirm("Voulez-vous vraiment annuler cette réservation ?")) {
            return;
        }

        const jeton = getJeton();

        if (!jeton) {
            navigate("/connexion");
            return;
        }

        try {
            const reponse = await fetch(`${API}/reservations/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${jeton}` },
            });

            if (reponse.status === 401) {
                supprimerJeton();
                navigate("/connexion");
                return;
            }

            if (!reponse.ok) {
                throw new Error("Impossible d'annuler la réservation.");
            }
            setVersion((v) => v + 1); // déclenche le useEffect pour recharger les réservations
            // retire la réservation de la liste affichée
            // setmesReservations((liste) => liste.filter((r) => r.id !== id));
        } catch (e: any) {
            window.alert(e.message || "Service indisponible, réessayez plus tard.");
        }
    }

    if (chargement) {
    return <p className="p-6 text-[#2B2A29]">Chargement...</p>;
    }

    if (erreur) {
        return <p className="p-6 text-[#C86D51]">{erreur}</p>;
    }

    return (
        <main className="mx-auto max-w-3xl bg-[#F7F4EF] p-6">
            <h1 className="mb-6 text-2xl font-semibold text-[#2B2A29]">
                Mes réservations
            </h1>

            {mesReservation.length === 0 ? (
                <p className="text-[#2B2A29]">
                    Vous n'avez aucune réservation.{" "}
                    <Link to="/recherche" className="text-[#C86D51] underline">
                        Découvrir les chambres
                    </Link>
                </p>
            ) : (
                <ul className="space-y-4">
                    {mesReservation.map((r) => (
                        <li key={r.id} className={carteClasse}>
                            <div className="flex items-start justify-between">
                                <h2 className="text-lg font-medium text-[#2B2A29]">
                                    Chambre {r.chambre?.numero ?? r.chambreId}
                                </h2>
                                <span className={statutClasse}>{r.statut}</span>
                            </div>
                            <p className="mt-2 text-sm text-[#2B2A29]">
                                Du {formatDate(r.dateArrivee)} au {formatDate(r.dateDepart)}
                            </p>
                            <p className="text-sm text-[#2B2A29]">
                                {r.nbPersonnes} personne(s)
                            </p>
                            {r.demandeSpeciale && (
                                <p className="mt-2 text-sm italic text-[#2B2A29]">
                                    Demande : {r.demandeSpeciale}
                                </p>
                            )}
                            {r.statut === "annulee" ? (
                                <p className="mt-4 text-sm font-medium text-[#C86D51]">
                                    Réservation annulée
                                </p>
                            ) : r.statut === "refusee" ? (
                                <p className="mt-4 text-sm font-medium text-[#C86D51]">
                                    Réservation refusée
                                </p>
                            ) : (
                                <button type="button" onClick={() => annulerReservation(r.id)} className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                                    Annuler la réservation 
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}

function supprimerJeton(): void {
    localStorage.removeItem("jeton");
}
