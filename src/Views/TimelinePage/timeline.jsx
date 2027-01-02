import React from 'react';
import styles from './timeline.module.css';
import Reveal from '../../common/motion/Reveal';
import PageHero from '../../common/PageHero/PageHero';
import heroImage from '../../assests/images/timeline/ClubEvent.jpg';
import AGE from '../../assests/images/timeline/Age.jpeg';
import University from '../../assests/images/timeline/university.jpeg';
import Footer from '../HomePage/Footer/footer';

const TimelineData = [
  {
    title: 'All Island Age Group',
    description: 'The All Island Age Group Badminton Championship was a thrilling event last year with over 1,000 participants competing across four age categories; Under 9, 11, 13, and 15. It showcased young talent making it one of the most exciting and competitive school level badminton tournaments.',
    imageSrc: AGE,
    imageAlt: 'All Island Age Group Event',
  },
  {
    title: 'University Badminton Championship',
    description: 'The University Badminton Championship 2025 is set to bring together some of the brightest badminton talent from universities and institutions across the country. Exclusively for full-time undergraduate students, this tournament features both team and individual events. The event promises high-energy competition, showcasing passion, sportsmanship, and the determination of university athletes striving to make their mark in the sport.',
    imageSrc: University,
    imageAlt: 'University Badminton Championship',
  },
];

const CompanyTimeline = () => (
  <div>
    <PageHero title="Events" image={heroImage} imagePosition="center 20%" />
    <section className="site-section site-section--surface">
      <div className={`site-wrap ${styles.events}`}>
        {TimelineData.map(({ title, description, imageSrc, imageAlt }) => (
          <Reveal as="article" key={title} className={styles.event}>
            <img src={imageSrc} alt={imageAlt} width="720" height="480" loading="lazy" />
            <div>
              <h2 className="site-heading">{title}</h2>
              <p className="site-text">{description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
    <Footer />
  </div>
);

export default CompanyTimeline;
