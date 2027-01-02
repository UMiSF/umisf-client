import React from "react";
import PageHero from "../../common/PageHero/PageHero";
import Footer from "../HomePage/Footer/footer";
import heroImage from "../../assests/images/draws.jpg";
import styles from "./drawsPage.module.css";

// "#" marks a document that has not been published yet.
const isPublished = (url) => Boolean(url) && url !== "#";

const GUIDELINES_URL = "#";

const DrawsPage = () => {
  const draws = [
    {
      name: "Age Group",
      label: "Draws & Schedule",
      url: "#",
    },
    {
      name: "University Individual",
      label: "Draws & Schedule",
      url: "#",
    },
    {
      name: "University Team",
      label: "Draws & Schedule",
      url: "#",
    },
    // --- Future: uncomment and set url when published ---
    // { name: "University Staff", label: "Draws & Schedule", url: "https://docs.google.com/spreadsheets/d/1r6T6vozhdqDMiDk7HjqMXUeDtvAxaGxa/edit?usp=sharing" },
    // { name: "Club Team", label: "Draws & Schedule", url: "#" },
    // { name: "Novices", label: "Draws & Schedule", url: "https://docs.google.com/spreadsheets/d/1Xmy84F2Uk1Gk7F2LU1B45e_pY0CEEyF1/edit?usp=sharing" },
    // { name: "Invitational School", label: "Draws & Schedule", url: "#" },
  ];

  return (
    <>
      <PageHero
        title="Draws and Entries"
        intro="Location: MBA Badminton Courts, Colombo"
        image={heroImage}
      />
      <section className="site-section">
        <div className="site-wrap">
          <h2 className="site-heading">Draws &amp; Schedule</h2>
          <ul className={styles.list}>
            {draws.map(({ name, label, url }) => (
              <li key={name}>
                <h3>{name}</h3>
                {isPublished(url) ? (
                  <a href={url} target="_blank" rel="noreferrer" className="site-btn site-btn--primary">
                    View {label}
                  </a>
                ) : (
                  <span className={styles.pending}>Not published yet</span>
                )}
              </li>
            ))}
            <li>
              <h3>Guidelines (PDF)</h3>
              {isPublished(GUIDELINES_URL) ? (
                <a
                  href={GUIDELINES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="site-btn site-btn--primary"
                >
                  View Guidelines
                </a>
              ) : (
                <span className={styles.pending}>Not published yet</span>
              )}
            </li>
          </ul>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default DrawsPage;
