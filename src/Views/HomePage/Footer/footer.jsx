import React from "react";
import { Link } from "react-router-dom";
import logo from "../../../assests/images/umisf_logo.png";
import { HOTLINE } from "../../../constants/hotline";
import styles from "./footer.module.css";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/draws", label: "Draws" },
  { to: "/Timeline", label: "Events" },
  { to: "/photos", label: "Gallery" },
  { to: "/contact-us", label: "Contact Us" },
];

const SOCIAL_LINKS = [
  {
    label: "UMiSF on Instagram",
    icon: "bxl-instagram",
    url: "https://www.instagram.com/_umisf_?igsh=MTJmdW9wdWJocHk4NA==",
  },
  {
    label: "UMiSF on Facebook",
    icon: "bxl-facebook",
    url: "https://www.facebook.com/share/1J4dHU361j/?mibextid=wwXIfr",
  },
  {
    label: "University of Moratuwa on Twitter",
    icon: "bxl-twitter",
    url: "https://twitter.com/MoratuwaUni",
  },
];

const Footer = () => (
  <footer className={styles.footer}>
    <div className={`site-wrap ${styles.columns}`}>
      <div>
        <img src={logo} alt="UMiSF" width="64" height="64" />
        <p>
          UMiSF is the annual badminton tournament organized by the badminton team of the
          University of Moratuwa.
        </p>
      </div>
      <nav aria-label="Footer" className={styles.links}>
        {QUICK_LINKS.map(({ to, label }) => (
          <Link key={to} to={to}>
            {label}
          </Link>
        ))}
      </nav>
      <div>
        <a className={styles.hotline} href={HOTLINE.href}>
          <span>Hotline</span>
          {HOTLINE.label}
        </a>
        <div className={styles.social}>
          {SOCIAL_LINKS.map(({ label, icon, url }) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <i className={`bx ${icon}`} aria-hidden="true"></i>
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="site-wrap">
      <div className={styles.bottom}>
        © {new Date().getFullYear()} UMiSF. developers@umisf.web
      </div>
    </div>
  </footer>
);

export default Footer;
