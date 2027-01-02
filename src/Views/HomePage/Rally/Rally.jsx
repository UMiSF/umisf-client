import React from "react";
import useInView from "../../../common/motion/useInView";
import styles from "./rally.module.css";

const FLIGHT_PATH = "M40 190 C 200 -30, 560 -30, 745 176";

const MILESTONES = [
  { value: "2007", text: "The first UMiSF is played." },
  { value: "2011", text: "Teams from India and Malaysia join us." },
  { value: "1,000+", text: "Players take part in most years." },
];

// A shuttlecock crosses the net once as the tournament's story scrolls in.
const Rally = () => {
  const [ref, isInView] = useInView(0.35);

  return (
    <section
      ref={ref}
      className={`site-section site-section--dark ${styles.rally} ${
        isInView ? styles.playing : ""
      }`}
    >
      <div className="site-wrap">
        <h2 className="site-heading">One long rally since 2007</h2>
        <svg className={styles.court} viewBox="0 0 800 220" aria-hidden="true">
          <path className={styles.floor} d="M10 210 H790" />
          <path className={styles.net} d="M400 210 V112 M388 112 H412 M394 126 H406 M394 140 H406 M394 154 H406" />
          <path className={styles.trail} d={FLIGHT_PATH} pathLength="1" />
          <g className={styles.shuttle}>
            <path className={styles.feathers} d="M8 -5 L-22 -15 L-18 -5 L-24 0 L-18 5 L-22 15 L8 5 Z" />
            <path className={styles.ribs} d="M6 -3 L-18 -9 M6 0 H-20 M6 3 L-18 9" />
            <circle className={styles.cork} cx="11" cy="0" r="6.5" />
          </g>
        </svg>
        <ul className={styles.milestones}>
          {MILESTONES.map(({ value, text }, index) => (
            <li key={value} style={{ "--order": index }}>
              <strong>{value}</strong>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Rally;
