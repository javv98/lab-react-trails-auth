import { Navigate, Outlet, replace } from "react-router-dom";
export default function PrivateRoute({ token }) {

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />;
}
