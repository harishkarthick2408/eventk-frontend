import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/navbar.jsx";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
