import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import NGOs from "./pages/NGOs";
import Volunteers from "./pages/Volunteers";
import Refugees from "./pages/Refugees";
import Services from "./pages/Services";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ngos" element={<NGOs />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/refugees" element={<Refugees />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;