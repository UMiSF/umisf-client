import React from "react";
import styles from "./photoGrid.module.css";

const PORTRAIT_PHOTOS = ["26.jpg"];

// Grid of photos bundled in assests/images/gallery.
const PhotoGrid = ({ photos }) => (
  <div className={styles.grid}>
    {photos.map((photo, index) => (
      <div
        key={photo}
        className={`${styles.photo} ${PORTRAIT_PHOTOS.includes(photo) ? styles.portrait : ""}`}
      >
        <img
          src={require(`../../assests/images/gallery/${photo}`)}
          alt={`UMiSF match day, ${index + 1} of ${photos.length}`}
          loading="lazy"
        />
      </div>
    ))}
  </div>
);

export default PhotoGrid;
