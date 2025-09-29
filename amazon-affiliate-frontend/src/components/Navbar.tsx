import { useState } from "react";
import { House, Book , Computer , Sun,   Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: House , Link: '/' },
    { name: "Books", icon: Book , Link: '/books'},
    { name: "Software Tools", icon: Computer , Link: '/software' },
    { name: "Fitness", icon: House , Link: '/fitness'},
    { name: "Beauty Products", icon: House , Link: '/beauty'},
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white text-black shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold cursor-pointer tracking-wide">
          <Link to= "/layout"> Godwin Store </Link>
        </h1>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.Link}
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-800 transition"
            >
              <item.icon size={18} />
              <span>  {item.name}  </span>
            </Link>
          ))}
        </div>

        {/* Right Controls */}
        <div className="hidden md:flex items-center space-x-4">
          
          <button className="flex items-center gap-1 text-sm py-2 px-3 rounded-md hover:bg-gray-800 transition">
            
            <Sun size={16} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex items-center p-2 rounded-md hover:bg-gray-800 transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-black border-t text-white border-gray-800 px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href="#"
              className="flex items-center gap-2 py-2 px-3  rounded-md hover:bg-gray-800 transition"
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

