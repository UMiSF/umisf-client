import React, { useState } from "react";
import { HOTLINE } from "../../constants/hotline";
import styles from "./contactus.module.css";
import Footer from "../HomePage/Footer/footer";
import PageHero from "../../common/PageHero/PageHero";
import captainMalePhoto from "../../assests/images/captain-male-2027-web.jpg";
import viceCaptainMalePhoto from "../../assests/images/viceCaptain-male-2027-web.jpg";
import captainFemalePhoto from "../../assests/images/captain-female-2027-web.jpg";
import viceCaptainFemalePhoto from "../../assests/images/viceCaptain-female-2027-web.jpg";
import heroImage from "../../assests/images/R.jpeg";
import Member from "./Member/memberComponent";
import { message } from "antd";
import Axios from "axios";
import { Form } from "react-bootstrap";

const createEmptyFeedback = () => ({
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  sentDate: new Date(),
});

function ContactUs() {
  const [feedback, setFeedback] = useState(createEmptyFeedback);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validated, setValidated] = useState(false); //form validation

  async function handleSubmit(e) {
    e.preventDefault();
    setValidated(true);
    if (!e.currentTarget.checkValidity()) return;

    setIsSubmitting(true);
    try {
      await Axios.post(process.env.REACT_APP_API_URL + "/feedbacks/add", {
        feedbackData: feedback,
      });
      setFeedback(createEmptyFeedback());
      setValidated(false);
      message.success("Message sent. Thank you for contacting us.");
    } catch (error) {
      message.error(
        error.response?.data?.message || "Your message was not sent. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const [captainMaleDetails] = useState([
    {
      name: "Tharusha Madhubanu",
      tag: "Captain",
      phone: "+94 70 110 5129",
      email: "",
      facebook: "",
      linkedin: "#",
      image: captainMalePhoto,
    },
    {
      name: "Thamindu Ubeysekara",
      tag: "Vice Captain",
      phone: "+94 71 154 2734",
      email: "Hirurash02@gmail.com",
      facebook: "https://www.facebook.com/share/1fohxb5Rpo/?mibextid=wwXIfr",
      linkedin: "",
      image: viceCaptainMalePhoto,
    },
  ]);

  const [captainFeMaleDetails] = useState([
    {
      name: "Chenali Ranawana",
      tag: "Captain",
      phone: "+94 76 278 1695",
      email: "shdissanayake23@gmail.com",
      facebook: "https://www.facebook.com/share/17xtrCytKk/",
      linkedin: "https://www.linkedin.com/in/thulani-jayathilake-7913a629b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: captainFemalePhoto,
    },
    {
      name: "Sithmi Ranathunga",
      tag: "Vice Captain",
      phone: "+94 71 307 1193",
      email: "kavindipatabendige2002@gmail.com",
      facebook: "",
      linkedin: "",
      image: viceCaptainFemalePhoto,
    },
  ]);

  const updateField = (field) => (e) => {
    const { value } = e.target;
    setFeedback((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <div>
      <PageHero title="Contact Us" image={heroImage} imagePosition="center top" />

      <section className="site-section site-section--surface">
        <div className="site-wrap">
          <h2 className="site-heading">Team Captains</h2>
          <div className={styles.members}>
            {[...captainMaleDetails, ...captainFeMaleDetails].map((captain) => (
              <Member key={captain.name} details={captain} />
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className={`site-wrap ${styles.formLayout}`}>
          <div>
            <h2 className="site-heading">Send Us a Message</h2>
            <p className="site-text">
              For urgent questions, call the hotline on{" "}
              <a className={styles.hotline} href={HOTLINE.href}>
                {HOTLINE.label}
              </a>
              .
            </p>
          </div>
          <Form
            className={`needs-validation ${styles.form}`}
            noValidate
            validated={validated}
            onSubmit={handleSubmit}
          >
            <div className={styles.field}>
              <label htmlFor="Firstname">First name</label>
              <input
                type="text"
                className="form-control"
                id="Firstname"
                name="firstName"
                autoComplete="given-name"
                required
                onChange={updateField("firstName")}
                value={feedback.firstName}
              />
              <div className="invalid-feedback">Enter your first name.</div>
            </div>
            <div className={styles.field}>
              <label htmlFor="Lastname">Last name</label>
              <input
                type="text"
                className="form-control"
                id="Lastname"
                name="lastName"
                autoComplete="family-name"
                required
                onChange={updateField("lastName")}
                value={feedback.lastName}
              />
              <div className="invalid-feedback">Enter your last name.</div>
            </div>
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="Email">Email</label>
              <input
                type="email"
                className="form-control"
                id="Email"
                name="email"
                autoComplete="email"
                spellCheck={false}
                required
                onChange={updateField("email")}
                value={feedback.email}
              />
              <div className="invalid-feedback">Enter a valid email address.</div>
            </div>
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="message">Message</label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="5"
                required
                onChange={updateField("message")}
                value={feedback.message}
              ></textarea>
              <div className="invalid-feedback">Write your message.</div>
            </div>
            <div className={styles.wide}>
              <button className="site-btn site-btn--primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </div>
          </Form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ContactUs;
