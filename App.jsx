import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import './App.css';  // 👈 MUST import this
import Footer from "./Footer"; // ✅ make sure filename matches
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
