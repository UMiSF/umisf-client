import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../../../common/motion/Reveal";
import styles from "./why.module.css";

const Why = () => (
  <section className="site-section site-section--surface">
    <div className={`site-wrap ${styles.layout}`}>
      <Reveal as="h2" className={styles.statement}>
        Come for the badminton. Stay for the people.
      </Reveal>
      <Reveal order={1}>
        <p className="site-text">
          UMiSF is the annual badminton tournament organized by the badminton team of the
          University of Moratuwa. We warmly welcome badminton enthusiasts from across the island to come together in a spirit of friendly
          competition and sportsmanship, to showcase their skills, and to meet others who share
          their passion for badminton.
        </p>
        <Link to="/about" className={`site-btn site-btn--outline ${styles.more}`}>
          Our Story
        </Link>
      </Reveal>
    </div>
  </section>
);

export default Why;
