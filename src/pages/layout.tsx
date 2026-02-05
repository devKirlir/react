import { Header } from "../components";
import { Outlet } from "react-router";

export const Layout = () => {
  return (
    <div className="bg-[#191E22] min-h-screen p-4 md:p-4">
      <div className="max-w-[1200px] mx-auto">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};
