import React from "react";
import HeaderPage from "../../Views/HeaderPage/HeaderPage";
import styles from "./pageHero.module.css";

// Navigation plus a photo banner with the page title.
const PageHero = ({ title, intro, image, imagePosition = "center" }) => (
  <header
    className={styles.hero}
    style={{ "--hero-image": `url(${image})`, backgroundPosition: imagePosition }}
  >
    <HeaderPage />
    <div className={`site-wrap ${styles.content}`}>
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
  </header>
);

export default PageHero;
