import React, { useState } from "react";
import { motion } from "framer-motion";
import "./header.css";
import Logo from "../../assets/Black-89a94088.png";

const links = [
  { href: "#home", icon: "uil uil-estate", label: "Home", active: true },
  { href: "#about", icon: "uil uil-user", label: "About" },
  { href: "#services", icon: "uil uil-briefcase-alt", label: "Services" },
  { href: "#skills", icon: "uil uil-file-alt", label: "Expertise" },
  { href: "#portfolio", icon: "uil uil-scenery", label: "Smiles" },
  { href: "#contact", icon: "uil uil-message", label: "Contact" },
];

const Header = () => {
  const [Toggle, showMenu] = useState(false);

  return (
    <header className="header">
      <nav className="nav container">
        <motion.a
          href="#home"
          className="nav__logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img
            src={Logo}
            alt="Logo"
            className="nav__logo-img"
            style={{ height: "60px" }}
          />
        </motion.a>

        <div className={`nav__menu ${Toggle ? "show-menu" : ""}`}>
          <ul className="nav__list grid">
            {links.map((link) => (
              <li className="nav__item" key={link.href}>
                <motion.a
                  href={link.href}
                  className={`nav__link ${link.active ? "active-link" : ""}`}
                  onClick={() => showMenu(false)}
                  whileHover={{ y: -2, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <i className={`${link.icon} nav__icon`}></i> {link.label}
                </motion.a>
              </li>
            ))}
          </ul>

          <i
            className="uil uil-times nav__close"
            onClick={() => showMenu(!Toggle)}
          ></i>
        </div>

        <div className="nav__toggle" onClick={() => showMenu(!Toggle)}>
          <i className="uil uil-align-left"></i>
        </div>
      </nav>
    </header>
  );
};

export default Header;
