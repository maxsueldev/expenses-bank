import { FormEvent, useContext, useState } from "react";
import { onSignIn, onSignInWithGoogle } from "../firebase/auth";
import Container from "../components/Container";
import Form from "../components/Form";
import HeaderLogin from "../components/HeaderLogin";
import { AuthContext } from "../context/AuthContext";
import { Link, Navigate } from "react-router";
import googleIcon from "../assets/googleIcon.png";
import { IoCloseSharp } from "react-icons/io5";

const Login = () => {
  const [mail, setMail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const isLogin = true;

  const { userLoggedIn, loading } = useContext(AuthContext);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isSigningIn) {
      setIsSigningIn(true);
    }

    try {
      await onSignIn(mail, password);
    } catch (err) {
      setErrorMessage(`Erro ao tentar acessar o sistema: ${err}`);
      setIsSigningIn(false);
    }
  };

  const onGoogleSignIn = () => {
    if (!isSigningIn) {
      setIsSigningIn(true);
      onSignInWithGoogle().catch((err) => {
        setErrorMessage(`Erro ao tentar acessar o sistema: ${err}`);
        setIsSigningIn(false);
      });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const formProps = {
    onSubmit,
    mail,
    setMail,
    password,
    setPassword,
    isLogin,
    isSigningIn,
  };

  return (
    <Container>
      {userLoggedIn && <Navigate to={"/"} replace={true} />}
      <div className="md:h-dvh md:flex md:flex-col md:items-center md:justify-center lg:block">
        <HeaderLogin />
        <div className="lg:grid lg:grid-cols-2">
          <div className="hidden lg:flex"></div>
          <div className="lg:bg-white">
            <div className="md:p-6 md:bg-white md:border md:border-border md:rounded-xl">
              <h2>Bem-vindo de volta</h2>
              <p className="text-sm">
                Acesse sua conta para gerenciar suas finanças pessoais.
              </p>
              <Form {...formProps} />

              {errorMessage && (
                <div className="px-4 py-2 mt-6 text-xs bg-red text-white rounded-md flex justify-between items-start">
                  <p>{errorMessage}</p>
                  <IoCloseSharp size={26} onClick={() => setErrorMessage("")} />
                </div>
              )}

              <div className="py-4 flex items-center gap-2">
                <hr className="text-border w-full" />{" "}
                <p className="text-xs">ou</p>
              </div>

              <button
                type="submit"
                className="py-3 w-full bg-white text-black border border-border text-sm font-semibold rounded-3xl flex justify-center items-center gap-2"
                onClick={onGoogleSignIn}
                disabled={isSigningIn}
              >
                <img src={googleIcon} alt="Ícone do google" /> Continuar com
                Google
              </button>

              <p className="mt-4 text-sm text-center">
                Não tem uma conta?{" "}
                <Link to="/register">
                  <span className="text-purple font-semibold">Cadastre-se</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Login;
