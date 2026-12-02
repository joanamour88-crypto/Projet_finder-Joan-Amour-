//let jetonCourant = null;
// export const jeton = () => jetonCourant;
//export const setJeton =(t) => { jetonCourant = t};

export function getJeton() { return sessionStorage.getItem("jeton"); }
export function setJeton(token) { sessionStorage.setItem("jeton", token); }
export function supprimerJeton() { sessionStorage.removeItem("jeton"); }