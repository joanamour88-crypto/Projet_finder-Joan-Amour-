import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { getJeton } from './auth';

export default function RouteProtegee({ children }: { children: ReactNode }) {
    return getJeton() ? children : <Navigate to="/connexion" replace />
}