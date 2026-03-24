import { HashRouter, Routes, Route } from "react-router";
import RootLayout from "@/layouts/root-layout";
import Home from "@/pages/home";
import About from "@/pages/about";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
