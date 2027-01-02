import React from "react";
import { Link } from "react-router-dom";
import PhotoGrid from "../../../common/PhotoGrid/PhotoGrid";
import styles from "./gallery.module.css";

const Gallery = ({ gallery = [] }) => (
  <section className="site-section">
    <div className="site-wrap">
      <div className={styles.head}>
        <h2 className="site-heading">Our Gallery</h2>
        <Link to="/photos" className="site-btn site-btn--outline">
          View All Photos
        </Link>
      </div>
      <PhotoGrid photos={gallery} />
    </div>
  </section>
);

export default Gallery;
