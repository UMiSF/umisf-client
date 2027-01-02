import React, { useState } from "react";
import Reveal from "../../../common/motion/Reveal";
import { COMMITTEE_MESSAGES } from "../../../constants/committeeMessages";
import styles from "./voices.module.css";

// The captains' own words; choosing a face changes the quote.
const Voices = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { name, role, photo, excerpt } = COMMITTEE_MESSAGES[selectedIndex];

  return (
    <section className="site-section site-section--surface">
      <Reveal className={`site-wrap ${styles.layout}`}>
        <img key={photo} className={styles.portrait} src={photo} alt={name} width="750" height="1000" />
        <div>
          <h2 className={styles.title}>A word from your hosts</h2>
          <figure key={name} className={styles.quote} aria-live="polite">
            <blockquote>“{excerpt}”</blockquote>
            <figcaption>
              <strong>{name}</strong>
              {role}
            </figcaption>
          </figure>
          <div className={styles.faces}>
            {COMMITTEE_MESSAGES.map((person, index) => (
              <button
                key={person.name}
                type="button"
                aria-label={`Read ${person.name}’s message`}
                aria-pressed={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <img src={person.photo} alt="" />
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Voices;
