import { FormEvent, useState } from "react";
import { FiMail } from "react-icons/fi";
import { MdLockOutline } from "react-icons/md";
import { BsEye } from "react-icons/bs";
import { BsEyeSlash } from "react-icons/bs";

interface IFormProps {
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  mail: string;
  setMail: React.Dispatch<React.SetStateAction<string>>;
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  isLogin: boolean;
  isSigningIn?: boolean;
}

const Form = ({
  onSubmit,
  mail,
  setMail,
  password,
  setPassword,
  isLogin,
  isSigningIn,
}: IFormProps) => {
  const [typePassword, setTypePassword] = useState<"text" | "password">(
    "password",
  );
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);

  const changeVisiblePassword = () => {
    setTypePassword((prev) => (prev === "password" ? "text" : "password"));
    setIsVisiblePassword(!isVisiblePassword);
  };

  return (
    <form onSubmit={onSubmit} className="pt-6">
      <div className="mb-3 flex flex-col">
        <label className="mb-1 text-xs font-semibold" htmlFor="email">
          Email <span className="text-red2">*</span>
        </label>
        <div className="py-2 px-4 bg-white border border-border rounded-xl flex items-center gap-2">
          <FiMail size={22} />
          <input
            id="email"
            type="email"
            placeholder="voce@exemplo.com.br"
            value={mail}
            onChange={(e) => setMail(e.target.value)}
            required
            className="text-sm w-full outline-0"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <label className="mb-1 text-xs font-semibold" htmlFor="password">
          Senha <span className="text-red2">*</span>
        </label>
        <div className="py-2 px-4 bg-white border border-border rounded-xl flex items-center gap-2">
          <MdLockOutline size={22} />
          <input
            id="password"
            type={typePassword}
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="text-sm w-full outline-0"
          />
          {isVisiblePassword ? (
            <BsEyeSlash
              size={22}
              className="cursor-pointer"
              onClick={() => changeVisiblePassword()}
            />
          ) : (
            <BsEye
              size={22}
              className="cursor-pointer"
              onClick={() => changeVisiblePassword()}
            />
          )}
        </div>
      </div>

      {isLogin ? (
        <button
          type="submit"
          disabled={isSigningIn}
          className="py-3 mt-5 w-full bg-purple text-white text-sm font-semibold rounded-3xl cursor-pointer"
        >
          {isSigningIn ? "Entrando..." : "Entrar"}
        </button>
      ) : (
        <button
          type="submit"
          className="py-3 mt-5 w-full bg-purple text-white text-sm font-semibold rounded-3xl cursor-pointer"
        >
          Criar conta
        </button>
      )}
    </form>
  );
};

export default Form;
