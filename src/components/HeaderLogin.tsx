import { Link } from "react-router";
import { IoWalletOutline } from "react-icons/io5";

const HeaderLogin = () => {
  return (
    <header className="py-6 md:py-0 md:pb-4 lg:py-6">
      <div className="flex items-center gap-2">
        <div className="p-2 bg-purple rounded-xl">
          <IoWalletOutline className="text-white size-5 [&_path]:stroke-44 [&_rect]:stroke-44" />
        </div>
        <Link to="/login">
          <p className="font-space-grotesk text-lg md:text-[22px] lg:text-lg font-semibold">
            Expenses Bank
          </p>
        </Link>
      </div>
    </header>
  );
};

export default HeaderLogin;
