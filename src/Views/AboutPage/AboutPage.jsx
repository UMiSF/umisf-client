import React from "react";
import Footer from "../HomePage/Footer/footer";
import PageHero from "../../common/PageHero/PageHero";
import heroImage from "../../assests/images/about-container.jpg";
import photo2019 from "../../assests/images/2019.jpeg";
import photo2020 from "../../assests/images/2020.jpeg";
import photo2023 from "../../assests/images/2023.jpg";
import photo2026 from "../../assests/images/2026.jpg";
import captainMale from "../../assests/images/captain-male-2027-web.jpg";
import captainFemale from "../../assests/images/captain-female-2027-web.jpg";
import viceCaptainMale from "../../assests/images/viceCaptain-male-2027-web.jpg";
import viceCaptainFemale from "../../assests/images/viceCaptain-female-2027-web.jpg";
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

const COMMITTEE_MESSAGES = [
  {
    name: "Tharusha Madhubanu",
    role: "Captain",
    photo: captainMale,
    message:
      "I believe that UMISF is a great opportunity, especially for university as well as school players to flaunt their abilities and engage in a friendly rivalry. It is a prestigious event, and we are thrilled to hold it this year. We are eagerly counting down the days for great tournament filled with lasting experiences.",
  },
  {
    name: "Chenali Ranawana",
    role: "Captain",
    photo: captainFemale,
    message:
      "UMISF is not just about winning, but also about enjoying the game and having fun. With the intention of creating an atmosphere that fosters healthy competition and mutual respect among all players, we encourage all badminton enthusiasts to participate in this tournament and take advantage of this opportunity.",
  },
  {
    name: "Thamindu Ubeysekara",
    role: "Vice Captain",
    photo: viceCaptainMale,
    message:
      "UMISF is not just about competition; it’s about passion, sportsmanship, and unforgettable moments on the court. Embrace the challenge, respect your opponents, and enjoy every rally. Whether you play to win or for the love of the game, this tournament is your chance to shine. Join us and make history!",
  },
  {
    name: "Sithmi Ranathunga",
    role: "Vice Captain",
    photo: viceCaptainFemale,
    message:
      "UMISF is where the unexpected happens. New rivalries, new friendships, and moments that stick with you. This is your stage. Step in, play your game, and leave a mark.",
  },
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
          {PAST_TOURNAMENTS.map(({ year, photo }) => (
            <div key={year}>
              <img src={photo} alt={`UMiSF ${year}`} loading="lazy" />
              <h3>{year}</h3>
            </div>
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
          {COMMITTEE_MESSAGES.map(({ name, role, photo, message }) => (
            <article key={name} className={styles.message}>
              <img src={photo} alt={name} width="750" height="1000" loading="lazy" />
              <div>
                <p>{message}</p>
                <h3>{name}</h3>
                <span>{role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default AboutPage;
