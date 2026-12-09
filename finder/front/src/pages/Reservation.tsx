import { useState, type FormEvent, useEffect  } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API } from "../config.js";
import { getJeton, supprimerJeton } from "../auth.js";
import type { Reservation, Chambre } from "../types.js";

// Palette : Lin #F7F4EF, Crème #EBE5DC, Charbon #2B2A29, Terracotta #C86D51, Vert sauge #7A8B7A
const labelClasse = "block text-sm font-medium text-[#2B2A29]";
const champClasse =
    "mt-1 block w-full rounded-md border-[#7A8B7A] bg-[#F7F4EF] text-[#2B2A29] shadow-sm focus:border-[#C86D51] focus:ring-[#C86D51] sm:text-sm";
const boutonClasse =
    "inline-flex w-full items-center justify-center rounded-md bg-[#C86D51] px-5 py-2.5 text-sm font-medium text-[#2B2A29] shadow-sm transition-colors hover:bg-[#d98163] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A8B7A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBE5DC] disabled:opacity-60";

interface ReservationResponse {
    erreur?: string;
}

export default function Reservation() {
    const { chambreId } = useParams(); // route : /reservation/:chambreId
    const navigate = useNavigate();

    const [dateArrivee, setDateArrivee] = useState("");
    const [dateDepart, setDateDepart] = useState("");
    const [nbPersonnes, setNbPersonnes] = useState(1);
    const [demandeSpeciale, setDemandeSpeciale] = useState("");
    const [chambre, setChambre] = useState<Chambre | null>(null);
    const [chargement, setChargement] = useState(false);
    const [erreur, setErreur] = useState<string | null>(null);

    useEffect(() => {
        fetch(`${API}/chambres/${chambreId}`)
        .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.json();
        })
        .then((data: Chambre) => setChambre(data))
        .catch(() => setErreur('Impossible de charger la chambre.'))
        .finally(() => setChargement(false));
    }, [chambreId]);

    async function reserver(e: FormEvent<HTMLFormElement>): Promise<void> {
        e.preventDefault();
        setErreur(null);

        const jeton = getJeton();

        if (!jeton) {
            navigate("/connexion");
            return;
        }

        if (new Date(dateArrivee) >= new Date(dateDepart)) {
            setErreur("La date de départ doit être après la date d'arrivée.");
            return;
        }

        setChargement(true);
        try {
            const reponse = await fetch(`${API}/reservations/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jeton}`,
                },
                body: JSON.stringify({
                    chambreId: Number(chambreId),
                    dateArrivee,
                    dateDepart,
                    nbPersonnes: Number(nbPersonnes),
                    demandeSpeciale: demandeSpeciale || undefined,
                } as Reservation),
            });

            if (reponse.status === 401) {
                supprimerJeton();
                navigate("/connexion");
                return;
            }

            const donnees: ReservationResponse = await reponse.json();

            if (!reponse.ok) {
                setErreur(donnees.erreur || "Réservation impossible.");
                return;
            }

            navigate("/mesReservations");
        } catch {
            setErreur("Service indisponible, réessayez plus tard.");
        } finally {
            setChargement(false);
        }
    }

    return (
        <div className="mx-auto max-w-lg bg-[#F7F4EF] p-6">
            <h1 className="mb-6 text-2xl font-semibold text-[#2B2A29]">
                Réserver la chambre {chambreId}
            </h1>

            <form onSubmit={reserver} className="space-y-4 rounded-md bg-[#EBE5DC] p-6">
                <div>
                    <label htmlFor="dateArrivee" className={labelClasse}>Date d'arrivée</label>
                    <input
                        id="dateArrivee"
                        type="date"
                        required
                        min={new Date().toLocaleDateString("sv-SE")} 
                        value={dateArrivee}
                        onChange={(e) => setDateArrivee(e.target.value)}
                        className={champClasse}
                    />
                </div>

                <div>
                    <label htmlFor="dateDepart" className={labelClasse}>Date de départ</label>
                    <input
                        id="dateDepart"
                        type="date"
                        required
                        min={dateArrivee}
                        value={dateDepart}
                        onChange={(e) => setDateDepart(e.target.value)}
                        className={champClasse}
                    />
                </div>

                <div>
                    <label htmlFor="nbPersonnes" className={labelClasse}>Nombre de personnes</label>
                    <input
                        id="nbPersonnes"
                        type="number"
                        min="1"
                        max={chambre?.capacite}
                        required
                        value={nbPersonnes}
                        onChange={(e) => setNbPersonnes(Number(e.target.value))}
                        className={champClasse}
                    />
                </div>

                <div>
                    <label htmlFor="demandeSpeciale" className={labelClasse}>
                        Demande spéciale (facultatif)
                    </label>
                    <textarea
                        id="demandeSpeciale"
                        rows={3}
                        value={demandeSpeciale}
                        onChange={(e) => setDemandeSpeciale(e.target.value)}
                        className={champClasse}
                    />
                </div>

                {erreur && <p className="text-sm text-[#C86D51]">{erreur}</p>}

                <button type="submit" disabled={chargement} className={boutonClasse}>
                    {chargement ? "Envoi..." : "Réserver"}
                </button>

                <Link to="/" className="block text-center text-sm text-[#2B2A29] underline">
                    Annuler
                </Link>
            </form>
        </div>
    );
}