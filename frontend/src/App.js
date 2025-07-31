import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Pricing from "./components/pricing";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </Router>
  );
}

export default App;
