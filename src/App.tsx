import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import Home from "./components/pages/Home";
import Food from "./components/pages/Food";
import Map from "./components/pages/Map";
import Coach from "./components/pages/Coach";
import Mes from "./components/pages/Mes";
import MesDetail from "./components/pages/MesDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<Map />} />
          <Route path="/coach" element={<Coach />} />
          <Route path="/chat" element={<Mes />} />
          <Route path="/chat/:id" element={<MesDetail />} />
          <Route path="/food" element={<Food />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
