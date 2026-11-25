//let jetonCourant = null;
// export const jeton = () => jetonCourant;
//export const setJeton =(t) => { jetonCourant = t};

export function getJeton() { return localStorage.getItem("jeton"); }
export function setJeton(token) { localStorage.setItem("jeton", token); }
export function supprimerJeton() { localStorage.removeItem("jeton"); }