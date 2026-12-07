import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';

const jeton = () => localStorage.getItem('token');

function RouteProtegee({ children }: { children: ReactNode }) {
    if (!jeton()) return <Navigate to="/connexion" replace />;
    return children;
}