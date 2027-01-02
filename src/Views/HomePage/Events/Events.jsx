import React from "react";
import Reveal from "../../../common/motion/Reveal";
import { REGISTRATIONS_OPEN, REGISTRATION_FORMS } from "../../../constants/registrations";
import ageGroupPhoto from "../../../assests/images/gallery/19.jpg";
import teamPhoto from "../../../assests/images/gallery/25.jpg";
import individualPhoto from "../../../assests/images/gallery/28.jpg";
import novicesPhoto from "../../../assests/images/gallery/29.jpg";
import styles from "./events.module.css";

const EVENTS = [
  {
    form: "ageGroup",
    name: "All Island Age Group",
    invite: "For the young players who stay on court until the lights go off.",
    photo: ageGroupPhoto,
  },
  {
    form: "universityTeam",
    name: "University Team",
    invite: "Wear your colours and play for the people beside you.",
    photo: teamPhoto,
  },
  {
    form: "universityIndividual",
    name: "University Individual",
    invite: "Your game, your name on the draw.",
    photo: individualPhoto,
  },
  {
    form: "novicesMensDouble",
    name: "Novices Men’s Doubles",
    invite: "Grab a partner and take the court together.",
    photo: novicesPhoto,
  },
];

const isClosed = (form) => form === "universityTeam" && !REGISTRATIONS_OPEN;

const Events = () => (
  <section className="site-section">
    <div className="site-wrap">
      <h2 className="site-heading">Find your event</h2>
      <div className={styles.grid}>
        {EVENTS.map(({ form, name, invite, photo }, index) => {
          const closed = isClosed(form);
          const linkProps = closed
            ? {}
            : { href: REGISTRATION_FORMS[form].url, target: "_blank", rel: "noreferrer" };
          return (
            <Reveal key={form} order={index % 2} className={styles.cell}>
              <a className={styles.card} {...linkProps}>
                <img src={photo} alt="" loading="lazy" />
                <div className={styles.copy}>
                  <h3>{name}</h3>
                  <p>{invite}</p>
                  <span className={styles.action}>
                    {closed ? "Registration closed" : "Register"}
                    {!closed && <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>}
                  </span>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Events;
