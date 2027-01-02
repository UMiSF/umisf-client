import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import RegisterMenu from "../../common/RegisterMenu/RegisterMenu";
import logo from "../../assests/images/umisf_logo.png";
import styles from "./headerPage.module.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/draws", label: "Draws" },
  { to: "/Timeline", label: "Events" },
  { to: "/photos", label: "Gallery" },
  { to: "/contact-us", label: "Contact Us" },
];

const HeaderPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <nav className={styles.nav} aria-label="Main">
      <div className={`site-wrap ${styles.bar}`}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="UMiSF home" width="48" height="48" />
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isMenuOpen}
          aria-controls="site-nav-links"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <i className={`bx ${isMenuOpen ? "bx-x" : "bx-menu"}`} aria-hidden="true"></i>
          {isMenuOpen ? "Close" : "Menu"}
        </button>

        <div
          id="site-nav-links"
          className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ""}`}
        >
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.linkActive : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
          <RegisterMenu className={styles.register} align="right" />
        </div>
      </div>
    </nav>
  );
};

export default HeaderPage;
