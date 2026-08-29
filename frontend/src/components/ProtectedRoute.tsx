import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: string[];
}

function ProtectedRoute({
    children,
    allowedRoles
}: ProtectedRouteProps) {
    const accessToken = localStorage.getItem(
        "accessToken"
    );
    const userString = localStorage.getItem(
        "user"
    );
    if (!accessToken || !userString) {
        return <Navigate to="/login" replace />;
    }
    const user = JSON.parse(userString);
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

export default ProtectedRoute;