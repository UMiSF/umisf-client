import React from "react";
import styles from "./membercomponent.module.css";

const hasLink = (value) => Boolean(value) && value !== "#";

function Member({ details }) {
  const { name, tag, phone, email, facebook, linkedin, image } = details;
  const socialLinks = [
    { label: "Email", icon: "bxl-gmail", href: hasLink(email) ? `mailto:${email}` : "" },
    { label: "Facebook", icon: "bxl-facebook", href: facebook },
    { label: "LinkedIn", icon: "bxl-linkedin", href: linkedin },
  ].filter(({ href }) => hasLink(href));

  return (
    <article className={styles.member}>
      <img
        src={image}
        alt={name}
        width="750"
        height="1000"
        loading="lazy"
      />
      <h3>{name}</h3>
      <p>{tag}</p>
      <a className={styles.phone} href={`tel:${phone.replace(/\s/g, "")}`}>
        {phone}
      </a>
      {socialLinks.length > 0 && (
        <div className={styles.social}>
          {socialLinks.map(({ label, icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on ${label}`}
            >
              <i className={`bx ${icon}`} aria-hidden="true"></i>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default Member;
