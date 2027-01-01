import { FormEvent, useContext, useState } from "react";
import Container from "../components/Container";
import Form from "../components/Form";
import HeaderLogin from "../components/HeaderLogin";
import { AuthContext } from "../context/AuthContext";
import { Link, Navigate } from "react-router";
import { IoCloseSharp } from "react-icons/io5";
import { onCreateUser } from "../firebase/auth";
import { FaRegCheckCircle } from "react-icons/fa";

const Register = () => {
  const [mail, setMail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const isLogin = false;

  const { userLoggedIn, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password.length < 6) {
      setErrorMessage("A senha deve conter pelo menos 6 caracteres.");
      return;
    }

    try {
      await onCreateUser(mail, password);
    } catch (err) {
      setErrorMessage(`Erro ao cadastrar novo usuário: ${err}`);
    }
  };

  const formProps = {
    onSubmit,
    mail,
    setMail,
    password,
    setPassword,
    isLogin,
  };

  return (
    <main>
      {userLoggedIn && <Navigate to={"/"} replace={true} />}
      <div className="md:h-dvh md:flex md:flex-col md:items-center md:justify-center lg:grid lg:grid-cols-2 lg:items-start">
        <div className="lg:relative lg:h-dvh">
          <Container>
            <HeaderLogin />
            <div className="hidden lg:absolute lg:left-10 lg:right-10 lg:top-1/2 lg:flex lg:-translate-y-1/2 lg:flex-col lg:justify-center lg:items-center">
              <h1>Comece a organizar suas finanças hoje.</h1>
              <p className="text-base">
                Centralize entradas, saídas e pagamentos pendentes em um só
                lugar, com visualização clara por período.
              </p>
              <div className="mt-4 w-full">
                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="text-green" />
                  <p>Controle de receitas e despesas em tempo real</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="text-green" />
                  <p>Extrato completo com filtros por categoria e status</p>
                </div>
                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="text-green" />
                  <p>Registro rápido de lançamentos recorrentes</p>
                </div>
              </div>
            </div>
          </Container>
        </div>
        <div className="lg:bg-white lg:h-dvh lg:flex lg:justify-center lg:items-center">
          <Container>
            <div className="md:p-6 md:bg-white md:border md:border-border md:rounded-xl md:max-w-[70%] lg:max-w-[75%] md:mx-auto">
              <h2>Criar sua conta</h2>
              <p className="text-sm">
                Cadastre-se gratuitamente para começar a acompanhar seu saldo e
                suas movimentações.
              </p>
              <Form {...formProps} />

              {errorMessage && (
                <div className="px-4 py-2 mt-6 text-xs bg-red text-white rounded-md flex justify-between items-start">
                  <p>{errorMessage}</p>
                  <IoCloseSharp
                    size={26}
                    className="cursor-pointer"
                    onClick={() => setErrorMessage("")}
                  />
                </div>
              )}

              <p className="mt-4 text-sm text-center">
                Já tem uma conta?{" "}
                <Link to="/login">
                  <span className="text-purple font-semibold">Entrar</span>
                </Link>
              </p>
            </div>
          </Container>
        </div>
      </div>
    </main>
  );
};

export default Register;
