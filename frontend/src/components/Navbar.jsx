import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../components/Navbar.css";

export default function Navbar() {
  return (
    <nav className="bg-teal-700  flex justify-between items-center shadow-md fixed top-0 left-0 right-0 ">
      
      {/* Left side: Logo + Title */}
      <Link to="/">
          <img
            src={logo}
            alt="RefugeeConnect Logo"
            className="w-10 h-10 rounded-full cursor-pointer logo"
          />
        </Link>

      {/* Right side: Links */}
      <div className="flex space-x-6">
        <Link to="/ngos" className="text-white hover:text-gray-200 nav-link">NGOs</Link>
        <Link to="/volunteers" className="text-white hover:text-gray-200 nav-link">Volunteers</Link>
        <Link to="/refugees" className="text-white hover:text-gray-200 nav-link">Refugees</Link>
        <Link to="/services" className="text-white hover:text-gray-200 nav-link">Services</Link>
      </div>
    </nav>
  );
}