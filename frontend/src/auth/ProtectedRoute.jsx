import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './useAuth';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, role } = useAuth();
    const location = useLocation();

    // 1. Check if user is logged in
    if (!user) {
        // Pass current location so Login can redirect back after successful login
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 2. Check for role-based access
    if (allowedRoles && !allowedRoles.includes(role)) {
        // Redirect to customer home if role is not authorized
        return <Navigate to="/customer" replace />;
    }

    // 3. Render child routes
    return <Outlet />;
};

export default ProtectedRoute;
