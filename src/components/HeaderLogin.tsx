import { Link } from "react-router";
import { IoWalletOutline } from "react-icons/io5";

const HeaderLogin = () => {
  return (
    <header className="py-6">
      <Link to="/login">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-purple rounded-xl">
            <IoWalletOutline className="text-white size-5 [&_path]:stroke-44 [&_rect]:stroke-44" />
          </div>
          <p className="font-space-grotesk text-lg font-semibold">
            Expenses Bank
          </p>
        </div>
      </Link>
    </header>
  );
};

export default HeaderLogin;
