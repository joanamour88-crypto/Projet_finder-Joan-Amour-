import { Link, useNavigate } from "react-router-dom";

export default function Page_Introuvable() {
    return(
        <div>
            <p>Vous voulez aller sur la page : "{ window.location.href }", malheureusement la page est introuvable</p>
            <Link to="/recherche" className="font-medium text-[#2B2A29] underline hover:text-[#C86D51]">
                Page Recherche
            </Link>
        </div>
    )
}

