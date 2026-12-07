export interface Chambre {
    id: number;
    numero: number;
    categorie: string;
    capacite: number;
    description: string;
    prixNuit: number;
}

export interface Hotel {
    id: number;
    nom: string;
    etoiles: number;
    ville: string;
    description: string;
    adresse: string;
}

export interface Reservation {
    id: number | string;
    chambreId: number | string;
    chambre?: { numero: number | string } | null;
    statut: string;
    dateArrivee: string;
    dateDepart: string;
    nbPersonnes: number;
    demandeSpeciale?: string | null;
}

export interface Utilisateur {
    id: number | string;
    nom: string;
    prenom: string;
    email: string;
}