import { Outlet } from "react-router-dom";
import Container from "../components/Container";
import HeaderSystem from "../components/HeaderSystem";

export default function PrivateLayout() {
  return (
    <div className="min-h-screen">
      <HeaderSystem />

      <Container>
        <Outlet />
      </Container>
    </div>
  );
}
