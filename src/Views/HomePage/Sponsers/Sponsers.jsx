import React from "react";
import styles from "./sponsers.module.css";

const Sponsers = ({ sponsers = [] }) => {
  if (sponsers.length === 0) return null;

  return (
    <section className={styles.sponsers}>
      <div className="site-wrap">
        <h2>Event sponsored by</h2>
        <div className={styles.logos}>
          {sponsers.map((sponser) => (
            <img
              key={sponser}
              src={require(`../../../assests/images/sponsers/${sponser}`)}
              alt={sponser.replace(/\.[^.]+$/, "")}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sponsers;
