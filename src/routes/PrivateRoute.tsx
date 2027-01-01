import { Navigate } from "react-router-dom";
import { useContext, type ReactNode } from "react";
import { AuthContext } from "../context/AuthContext";

interface PrivateRouteProps {
  children: ReactNode;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const { userLoggedIn } = useContext(AuthContext);

  return userLoggedIn ? children : <Navigate to="/login" replace />;
}
