import { Outlet } from "react-router-dom";
import HeaderSystem from "../components/HeaderSystem";

export default function PrivateLayout() {
  return (
    <div className="min-h-screen">
      <HeaderSystem />
      <Outlet />
    </div>
  );
}
