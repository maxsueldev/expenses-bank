import { onSignOut } from "../firebase/auth";

const Home = () => {
  return <button onClick={() => onSignOut()}>SAIR</button>;
};

export default Home;
