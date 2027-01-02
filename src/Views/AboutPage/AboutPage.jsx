import React from "react";
import Footer from "../HomePage/Footer/footer";
import PageHero from "../../common/PageHero/PageHero";
import heroImage from "../../assests/images/about-container.jpg";
import photo2019 from "../../assests/images/2019.jpeg";
import photo2020 from "../../assests/images/2020.jpeg";
import photo2023 from "../../assests/images/2023.jpg";
import photo2026 from "../../assests/images/2026.jpg";
import { COMMITTEE_MESSAGES } from "../../constants/committeeMessages";
import Reveal from "../../common/motion/Reveal";
import styles from "./aboutPage.module.css";

const TARGETS = [
  "To attract a diverse range of skilled badminton players.",
  "To increase the popularity and awareness of the sport.",
  "To provide a safe and secure environment for players and spectators.",
  "Timely scheduling of matches and efficient resource management.",
  "To encourage social interaction and networking among participants.",
  "To promote fair play with strict adherence to rules and regulations.",
];

const PAST_TOURNAMENTS = [
  { year: "2019", photo: photo2019 },
  { year: "2020", photo: photo2020 },
  { year: "2023", photo: photo2023 },
  { year: "2026", photo: photo2026 },
];

const AboutPage = () => (
  <div>
    <PageHero title="About Us" image={heroImage} />

    <section className="site-section site-section--surface">
      <div className={`site-wrap ${styles.purpose}`}>
        <div>
          <h2 className="site-heading">Vision</h2>
          <p className="site-text">
            Our vision is to establish a platform for badminton enthusiasts to exhibit their talents
            and encourage a healthy sense of competition among players.
          </p>
          <h2 className={`site-heading ${styles.mission}`}>Mission</h2>
          <p className="site-text">
            To achieve our vision we aspire to organize a well-managed and fair badminton tournament
            that provides an enjoyable and memorable experience for all participants, while
            promoting fitness and sportsmanship.
          </p>
        </div>
        <div>
          <h2 className="site-heading">Targets</h2>
          <ul className={styles.targets}>
            {TARGETS.map((target) => (
              <li key={target}>{target}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="site-section site-section--dark">
      <div className="site-wrap">
        <h2 className="site-heading">Our History</h2>
        <p className="site-text">
          UMISF has been a long-standing event, spanning back to its inception in 2007. The tournament is carried out with the primary intention of providing a platform for badminton players to connect, compete, and hone their skills. Teams from India and Malaysia have participated in UMISF in 2011, marking a milestone in the history of university sports. For over a decade we were able to conduct this tournament successfully with the participation of 1000+ players in most of the years. In 2024, we proudly expanded our horizons by introducing Novices men's badminton championship to the tournament and we're confident that this year's events will be a huge success too.
        </p>
        <div className={styles.years}>
          {PAST_TOURNAMENTS.map(({ year, photo }, index) => (
            <Reveal key={year} order={index}>
              <img src={photo} alt={`UMiSF ${year}`} loading="lazy" />
              <h3>{year}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="site-section">
      <div className="site-wrap">
        <h2 className="site-heading">Messages From the Organizing Committee</h2>
        <p className="site-text">
          Badminton has always been a popular sport among the undergraduate community of our university. Since the inauguration of this annual tournament in 2007, we have expanded our horizons. It was indeed a success for us to reach the 1000 plus mark in the number of participants. UMiSF is a great platform to showcase the potential of youngsters, university students, and staff members, and with the latest updates on the Open Club Event and School Team Event, it is expanding more than ever before.We wish the participants the best of luck for the tournament and hope everyone will enjoy it.
        </p>
        <div className={styles.messages}>
          {COMMITTEE_MESSAGES.map(({ name, role, photo, message }, index) => (
            <Reveal as="article" key={name} order={index % 2} className={styles.message}>
              <img src={photo} alt={name} width="750" height="1000" loading="lazy" />
              <div>
                <p>{message}</p>
                <h3>{name}</h3>
                <span>{role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default AboutPage;
