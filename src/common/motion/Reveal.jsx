import React from "react";
import useInView from "./useInView";
import styles from "./motion.module.css";

// Fades and lifts its content into place the first time it is scrolled to.
// `order` staggers siblings.
const Reveal = ({ as: Tag = "div", order = 0, className = "", children }) => {
  const [ref, isInView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${isInView ? styles.shown : ""} ${className}`}
      style={{ "--order": order }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
