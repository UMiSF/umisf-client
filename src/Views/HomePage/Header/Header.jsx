import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeaderPage from "../../HeaderPage/HeaderPage";
import RegisterMenu from "../../../common/RegisterMenu/RegisterMenu";
import { REGISTRATIONS_OPEN } from "../../../constants/registrations";
import styles from "./header.module.css";

import image20 from "../../../assests/images/gallery/20.jpg";
import image29 from "../../../assests/images/gallery/29.jpg";
import image30 from "../../../assests/images/gallery/30.jpg";
import image31 from "../../../assests/images/gallery/31.jpg";
import image32 from "../../../assests/images/gallery/32.jpg";

const BACKGROUND_IMAGES = [image30, image31, image32, image29, image20];
const SLIDE_INTERVAL_MS = 5000;

const TITLE = "UMiSF";

const prefersReducedMotion = () =>
  Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

const Header = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!isPlaying) return undefined;
    const intervalId = setInterval(() => {
      setCurrentImageIndex((index) => (index + 1) % BACKGROUND_IMAGES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [isPlaying]);

  return (
    <header className={styles.hero}>
      <div className={styles.slides} aria-hidden="true">
        {BACKGROUND_IMAGES.map((image, index) => (
          <div
            key={image}
            className={`${styles.slide} ${index === currentImageIndex ? styles.active : ""}`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>

      <HeaderPage />

      <div className={`site-wrap ${styles.content}`}>
        <h1 translate="no" aria-label={TITLE}>
          {[...TITLE].map((letter, index) => (
            <span key={letter} aria-hidden="true" style={{ "--order": index }}>
              {letter}
            </span>
          ))}
        </h1>
        <p>
          University of Moratuwa International Shuttlers’ Fest.
          <br />
          Organized by the University of Moratuwa badminton team.
        </p>
        <div className={styles.actions}>
          {REGISTRATIONS_OPEN ? (
            <RegisterMenu className="site-btn site-btn--accent" opensUpward />
          ) : (
            <button type="button" className="site-btn site-btn--accent" disabled>
              Registration Closed
            </button>
          )}
          <Link to="/Timeline" className="site-btn site-btn--ghost">
            View Events
          </Link>
        </div>
      </div>

      <button
        type="button"
        className={styles.playToggle}
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={isPlaying ? "Pause background photos" : "Play background photos"}
      >
        <i className={`bx ${isPlaying ? "bx-pause" : "bx-play"}`} aria-hidden="true"></i>
      </button>
    </header>
  );
};

export default Header;
