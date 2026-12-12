import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import CoffeeBackground from "./components/CoffeeBackground";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import useTheme from "./hooks/useTheme";
import { profile } from "./data/profile";

// Ao trocar de página, volta ao topo (exceto quando vai rolar para uma seção)
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (!location.state?.scrollTo) window.scrollTo(0, 0);
  }, [location]);
  return null;
}

export default function App() {
  const [dark, setDark] = useTheme();

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <CoffeeBackground />
      <div className="relative z-10">
        <Navbar dark={dark} setDark={setDark} />
        <ScrollToTop />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projeto/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer className="py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </div>
  );
}