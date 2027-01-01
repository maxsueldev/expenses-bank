import { NavLink, useNavigate } from "react-router";
import { onSignOut } from "../firebase/auth";
import Container from "./Container";
import { IoWalletOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineLogout } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { IoNewspaperOutline } from "react-icons/io5";
import { FiPlusCircle } from "react-icons/fi";
import { useState } from "react";

const HeaderSystem = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await onSignOut();
    navigate("/login", { replace: true });
  };

  const [showMenuMobile, setShowMenuMobile] = useState(false);

  return (
    <header className="py-4 md:pb-4 bg-white">
      <Container>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple rounded-xl">
              <IoWalletOutline className="text-white size-5 [&_path]:stroke-44 [&_rect]:stroke-44" />
            </div>
            <NavLink to="/">
              <p className="font-space-grotesk text-base lg:text-lg font-semibold">
                Expenses Bank
              </p>
            </NavLink>
          </div>
          <div
            className={`md:flex text-xs lg:text-sm ${showMenuMobile ? "bg-white w-full md:w-fit absolute md:relative top-17 md:top-0 right-0 md:flex border-t border-border md:border-none" : "hidden"}`}
          >
            <nav>
              <ul
                className={`flex md:items-center gap-7 font-semibold ${showMenuMobile ? "pr-9 py-4 md:pr-0 md:py-0 flex-col md:flex-row items-end" : ""}`}
              >
                <li onClick={() => setShowMenuMobile(false)}>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `flex items-center gap-2 cursor-pointer ${isActive ? "text-purple md:px-3 md:py-2 md:bg-bg-purple md:border md:border-black md:rounded-3xl" : ""}`
                    }
                  >
                    <GoHome className="size-5" />
                    <p>Início</p>
                  </NavLink>
                </li>
                <li onClick={() => setShowMenuMobile(false)}>
                  <NavLink
                    to="/extract"
                    className={({ isActive }) =>
                      `flex items-center gap-2 cursor-pointer ${isActive ? "text-purple md:px-3 md:py-2 md:bg-bg-purple md:border md:border-black md:rounded-3xl" : ""}`
                    }
                  >
                    <IoNewspaperOutline className="size-5" />
                    <p>Extrato</p>
                  </NavLink>
                </li>
                <li onClick={() => setShowMenuMobile(false)}>
                  <NavLink
                    to="/newTransaction"
                    className={({ isActive }) =>
                      `flex items-center gap-2 cursor-pointer ${isActive ? "text-purple md:px-3 md:py-2 md:bg-bg-purple md:border md:border-black md:rounded-3xl" : ""}`
                    }
                  >
                    <FiPlusCircle className="size-5" />
                    <p>Nova transação</p>
                  </NavLink>
                </li>
                <li
                  className="md:hidden flex items-center gap-2 cursor-pointer"
                  onClick={() => handleSignOut()}
                >
                  <MdOutlineLogout className="size-5" />
                  <p>Sair</p>
                </li>
              </ul>
            </nav>
          </div>
          <div
            onClick={() => handleSignOut()}
            className="py-1 px-4 hidden md:flex items-center gap-1 border border-border rounded-4xl font-semibold text-xs lg:text-sm cursor-pointer"
          >
            <MdOutlineLogout className="size-5" />
            <p>Sair</p>
          </div>
          <div
            className="p-2 md:hidden border border-border rounded-full cursor-pointer"
            onClick={() => setShowMenuMobile(!showMenuMobile)}
          >
            <GiHamburgerMenu className="size-5" />
          </div>
        </div>
      </Container>
    </header>
  );
};

export default HeaderSystem;
