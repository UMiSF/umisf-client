import React from "react";
import { Link } from "react-router-dom";
import Reveal from "../../../common/motion/Reveal";
import RegisterMenu from "../../../common/RegisterMenu/RegisterMenu";
import { REGISTRATIONS_OPEN } from "../../../constants/registrations";
import styles from "./joinUs.module.css";

const JoinUs = () => (
  <section className={styles.join}>
    <Reveal className={`site-wrap ${styles.layout}`}>
      <div className={styles.copy}>
        <h2>See you on court.</h2>
        <p>Not sure which event suits you? Ask us. We were all first-timers once.</p>
      </div>
      <div className={styles.actions}>
        {REGISTRATIONS_OPEN && <RegisterMenu className="site-btn site-btn--primary" opensUpward />}
        <Link to="/contact-us" className="site-btn site-btn--outline">
          Talk to Us
        </Link>
      </div>
    </Reveal>
  </section>
);

export default JoinUs;
