import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";
function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/portfolio/" element={<Home />} />
        <Route path="/portfolio/about" element={<About />} />
        <Route path="/portfolio/contact" element={<Contact />} />
        <Route path="/portfolio/projects" element={<Projects />} />
        <Route path="/portfolio/technologies" element={<Technologies />} />
        {/* Any other address goes back to the portfolio home page */}
        <Route path="*" element={<Navigate to="/portfolio/" replace />} />
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
}
export default App;
