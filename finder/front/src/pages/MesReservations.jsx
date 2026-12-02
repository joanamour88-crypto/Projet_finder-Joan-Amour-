import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../config.js";
import { getJeton } from "../auth.js";

// Palette : Lin #F7F4EF, Crème #EBE5DC, Charbon #2B2A29, Terracotta #C86D51, Vert sauge #7A8B7A
const carteClasse =
    "rounded-md border border-[#7A8B7A] bg-[#EBE5DC] p-4 shadow-sm";
const statutClasse =
    "inline-block rounded-full bg-[#7A8B7A] px-3 py-1 text-xs font-medium text-[#F7F4EF]";

export default function MesReservations() {
    const [mesReservation, setmesReservations] = useState("");
    const [chargement, setChargement] = useState(false);
    const [erreur, setErreur] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        async function charger() {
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

                setmesReservations(await reponse.json());
            } catch (e) {
                setErreur(e.message || "Service indisponible, réessayez plus tard.");
            } finally {
                setChargement(false);
            }
        }
            charger();
        }, [navigate]);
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
                                    Du {r.dateArrivee} au {r.dateDepart}
                                </p>
                                <p className="text-sm text-[#2B2A29]">
                                    {r.nbPersonnes} personne(s)
                                </p>
                                {r.demandeSpeciale && (
                                    <p className="mt-2 text-sm italic text-[#2B2A29]">
                                        Demande : {r.demandeSpeciale}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </main>
        );
    }
    // async function mesreservations(e){
    //     e.preventDefault();
    //     setErreur(null);
    //     setChargement(true);

    //     try {
    //         const reponse = await fetch(`${API}/reservations/`, {
    //             method: "GET",
    //             headers: { "Content-Type": "application/json", Authorization: `Bearer ${ getJeton }`},
    //         })
    //     }catch {
    //         setErreur("Service indisponible, réessayez plus tard.");
    //     } finally {
    //         setChargement(false);
    //     }
    // }
