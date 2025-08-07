import EnhancedServiceDropdown from "@/components/layout/EnhancedServiceDropdown";
import FindLawyerDropdown from "@/components/layout/FindLawyerDropdown";
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-2" : "bg-white py-4"
      }`}
    >
      <div className="container-custom flex justify-between items-center">
        {/* Logo */}
        <div>
          <Link to="/" className="text-2xl font-bold text-primary font-roboto">
            Lawxygen
          </Link>
        </div>

        {/* Desktop Navigation */}
        {!isMobile && (
          <nav className="flex items-center space-x-8 font-roboto">
            <Link
              to="/"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            >
              Home
            </Link>
            <div className="services-dropdown-container">
              <EnhancedServiceDropdown />
            </div>
            <div className="find-lawyer-dropdown-container">
              <FindLawyerDropdown />
            </div>
            <Link
              to="/about"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            >
              About
            </Link>
            <Link
              to="/blog"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            >
              Contact
            </Link>
          </nav>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <button
            onClick={toggleMenu}
            className="text-gray-700 hover:text-primary focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile Navigation */}
      {isMobile && isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-6 flex flex-col space-y-4 z-[9999] font-roboto">
          <Link
            to="/"
            className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            onClick={toggleMenu}
          >
            Home
          </Link>
          <div className="relative">
            <Link
              to="/services"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
              onClick={toggleMenu}
            >
              Services
            </Link>
          </div>
          <div className="relative">
            <Link
              to="/find-lawyer"
              className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
              onClick={toggleMenu}
            >
              Find a Lawyer
            </Link>
          </div>
          <Link
            to="/about"
            className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            onClick={toggleMenu}
          >
            About
          </Link>
          <Link
            to="/blog"
            className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            onClick={toggleMenu}
          >
            Blog
          </Link>
          <Link
            to="/contact"
            className="text-gray-600 hover:text-primary font-medium text-sm transition-colors duration-200"
            onClick={toggleMenu}
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
