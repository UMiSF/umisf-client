import React, { useEffect } from 'react';
import Styles from './GalleryPage.module.css';
import AlbumCard from './AlbumCard';
import { useState } from 'react';
import PageHero from '../../common/PageHero/PageHero';
import PhotoGrid from '../../common/PhotoGrid/PhotoGrid';
import heroImage from '../../assests/images/gallery/32.jpg';
import Footer from '../HomePage/Footer/footer';
import { message } from 'antd';
import Axios from "axios";

// Shown until albums are added through the admin gallery.
const BUNDLED_PHOTOS = [
  "20.jpg", "21.jpg", "26.jpg", "22.jpg", "23.jpg", "25.jpg", "24.jpg",
  "28.jpg", "19.jpg", "27.jpg", "29.jpg", "30.jpg", "31.jpg", "32.jpg",
];

const GalleryPage = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL;
    if (!apiUrl) {
      setLoading(false);
      message.error("API URL is not configured.");
      return;
    }
    Axios.get(apiUrl + "/photo/getAll", { headers: {} })
      .then((res) => {
        const data = res.data?.data;
        setPhotos(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Photos fetch error:", error);
        const msg = error.response?.data?.message || error.message || "Failed to load photos.";
        message.error(msg);
        setPhotos([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const hasAlbums = photos.length > 0;

  return (
    <div>
      <PageHero title="Memories" intro="Let’s dive into our good old days!" image={heroImage} />
      <section className="site-section">
        <div className="site-wrap">
          {loading && <p className="site-text">Loading albums…</p>}
          {!loading && hasAlbums && (
            <div className={Styles['gallery-content']}>
              {photos.map((album) => (
                <AlbumCard key={album.year} title={album.year} photos={album.photos} />
              ))}
            </div>
          )}
          {!loading && !hasAlbums && <PhotoGrid photos={BUNDLED_PHOTOS} />}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default GalleryPage;
