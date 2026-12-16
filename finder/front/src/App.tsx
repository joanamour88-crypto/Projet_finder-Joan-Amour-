import { useState } from "react";
import NomPrenom from "./composants/NomPrenom.jsx";
import FicheHotel from './composants/FicheHotel.jsx';
import ListeChambre from './composants/ListeChambre.jsx';
import DetailChambre from './composants/DetailChambre.jsx';
import Accueil from './pages/Accueil';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import MesReservations from './pages/MesReservations';
import Recherche from './pages/Recherche';
import Reservation from './pages/Reservation';
import RouteProtegee from './RoutesProtegee';
import PageIntrouvable from './pages/Page_Introuvable';
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom';
import { getJeton, supprimerJeton } from "./auth.js"

const lienClasse = ({ isActive }: { isActive: boolean }) =>
  `relative rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A8B7A] ${
    isActive
      ? "text-[#F7F4EF] after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-[#C86D51]"
      : "text-[#EBE5DC]/70 hover:text-[#F7F4EF]"
  }`;

const boutonClasse = ({ isActive }: { isActive: boolean }) =>
  `rounded-md border px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A8B7A] ${
    isActive
      ? "border-[#C86D51] bg-[#C86D51] text-[#2B2A29]"
      : "border-[#C86D51] text-[#F7F4EF] hover:bg-[#C86D51] hover:text-[#2B2A29]"
  }`;

  

function BarreNav({ connecte, onLogout }: { connecte: boolean; onLogout: () => void }) {
  const navigate = useNavigate();
  const nom = localStorage.getItem("nom");
  const prenom = localStorage.getItem("prenom"); 

  function deconnexion() {
    localStorage.clear();
    supprimerJeton();
    onLogout();
    navigate("/");
  }

  return (
    <nav className="border-b border-[#7A8B7A]/40 bg-[#2B2A29]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-1 px-6 py-3">
        <Link to="/" className="mr-4 flex items-center">
          <img src="/logo-finder-f-clair.svg" alt="Finder" className="h-9" />
        </Link>

        <NavLink to="/" end className={lienClasse}>Accueil</NavLink>
        <NavLink to="/recherche" className={lienClasse}>Rechercher</NavLink>
        <NavLink to="/mesReservations" className={lienClasse}>Mes Réservations</NavLink>

        <div className="ml-auto flex items-center gap-2">
          {connecte ? (
            <div className="ml-auto flex items-center gap-2">
              {/* <NomPrenom className="text-[#F7F4EF]" /> */}
              <h3 className="text-[#F7F4EF]" >{ nom } { prenom } </h3>
              <button onClick={deconnexion} className={boutonClasse({ isActive: false })}>
                Déconnexion
              </button>
            </div>
          ) : (
            <>
              <NavLink to="/connexion" className={lienClasse}>Connexion</NavLink>
              <NavLink to="/inscription" className={boutonClasse}>Inscription</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  const [connecte, setConnecte] = useState(!!getJeton());

  return (
    <BrowserRouter>
      <BarreNav connecte={connecte} onLogout={() => setConnecte(false)} />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/connexion" element={<Connexion onLogin={() => setConnecte(true)} />} />
        <Route path="/recherche" element={<Recherche />} />
        <Route path="/mesReservations" element={<RouteProtegee><MesReservations/></RouteProtegee>} />
        <Route path="/reservation/:chambreId" element={<RouteProtegee><Reservation /></RouteProtegee>} />
        <Route path="*" element={<PageIntrouvable />} />
      </Routes>
    </BrowserRouter>
  );
}