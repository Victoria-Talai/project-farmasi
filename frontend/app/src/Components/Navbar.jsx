import { useState } from "react";
import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IoMdContact } from "react-icons/io";
import { FaInfoCircle, FaHome } from "react-icons/fa";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const toggleMenu = () => setMenuOpen((open) => !open);
  const currentLang = i18n.language;

  return (
    <nav className="flex items-center justify-between  py-4 border-b border-gray-300 bg-white relative transition-all container mx-auto">
      {/* Logo in stanga */}
      <NavLink to="/" className="flex items-center">
        <img className="h-16 mx-6" src={assets.logo} alt="logo" />
      </NavLink>

      {/* Linkuri in dreapta */}
      <div className="hidden sm:flex items-center gap-8 justify-end flex-1">
        <NavLink to="/" className="font-bold flex items-center gap-1">
          <FaHome color="black" size="1.4rem" />
          {t("menu.home")}
        </NavLink>
        <NavLink to="/about" className="font-bold flex items-center gap-1">
          <FaInfoCircle color="black" size="1.3rem" />
          {t("menu.about")}
        </NavLink>
        <NavLink to="/contact" className="font-bold flex items-center gap-1">
          <IoMdContact color="black" size="1.5rem" />
          {t("menu.contacts")}
        </NavLink>
        <div className="btn-lang mx-6 bg-gray-200 px-1 py-1 rounded-2xl">
          <span
            id="ro"
            onClick={() => handleLanguage("ro")}
            className={`cursor-pointer px-2 py-1 rounded transition ${
              currentLang === "ro"
                ? "bg-blue-500 text-white rounded-2xl font-bold"
                : "bg-gray-200 text-gray-700"
            }`}>
            ro
          </span>
          <span
            id="en"
            onClick={() => handleLanguage("en")}
            className={`cursor-pointer px-2 py-1 rounded transition ${
              currentLang === "en"
                ? "bg-blue-500 text-white  rounded-2xl font-bold"
                : "bg-gray-200 text-gray-700"
            }`}>
            en
          </span>
        </div>
      </div>
      <button
        className="burger md:hidden"
        onClick={toggleMenu}
        aria-label="Menu">
        <span className={menuOpen ? "burger-line open" : "burger-line"}></span>
        <span className={menuOpen ? "burger-line open" : "burger-line"}></span>
        <span className={menuOpen ? "burger-line open" : "burger-line"}></span>
      </button>
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm sm:hidden`}>
        <NavLink
          to="/"
          className="block font-bold"
          onClick={() => setMenuOpen(false)}>
          {t("menu.home")}
        </NavLink>
        <NavLink
          to="/about"
          className="block font-bold"
          onClick={() => setMenuOpen(false)}>
          {t("menu.about")}
        </NavLink>
        <NavLink
          to="/contact"
          className="block font-bold"
          onClick={() => setMenuOpen(false)}>
          {t("menu.contacts")}
        </NavLink>
        <NavLink
          to="/products"
          className="block font-bold"
          onClick={() => setMenuOpen(false)}>
          Products
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
