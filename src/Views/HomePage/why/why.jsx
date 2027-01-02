import React from "react";
import { Link } from "react-router-dom";
import styles from "./why.module.css";

// Events open for registration in 2027.
const CHAMPIONSHIPS = [
  "All Island Age Group",
  "University Team",
  "University Individual",
  "Novices Men’s Doubles",
];

const Why = () => (
  <section className="site-section site-section--surface">
    <div className={`site-wrap ${styles.layout}`}>
      <div>
        <h2 className="site-heading">About UMiSF</h2>
        <p className="site-text">
          UMiSF is the annual badminton tournament organized by Mora Badminton. We warmly welcome
          badminton enthusiasts from across the island to come together in a spirit of friendly
          competition and sportsmanship, to showcase their skills, with the intention of
          facilitating connections among individuals who share a passion for badminton.
        </p>
        <Link to="/about" className={`site-btn site-btn--outline ${styles.more}`}>
          Read More
        </Link>
      </div>
      <div>
        <h3 className={styles.listTitle}>Badminton championships</h3>
        <ul className={styles.list}>
          {CHAMPIONSHIPS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Why;
