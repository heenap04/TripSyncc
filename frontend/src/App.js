// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./components/home";
import Pricing from "./components/pricing";
import Profile from "./components/profile"
import About from "./components/about";
// import Navbar from "./components/navbar";
function App() {
  return (
    <BrowserRouter>
    {/* <Navbar /> */}
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
