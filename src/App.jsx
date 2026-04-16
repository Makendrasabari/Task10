import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

// Nested
import WebDev from "./pages/services/WebDev";
import AppDev from "./pages/services/AppDev";
import UIUX from "./pages/services/UIUX";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {}
        <Route path="/services" element={<Services />}>
          <Route path="web" element={<WebDev />} />
          <Route path="app" element={<AppDev />} />
          <Route path="uiux" element={<UIUX />} />
        </Route>

        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;