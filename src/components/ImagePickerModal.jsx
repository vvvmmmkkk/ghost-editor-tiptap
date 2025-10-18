import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom'; // 1. Import ReactDOM
import styles from './ImagePickerModal.module.css';

const ImagePickerModal = ({ onSelect, onClose }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch('https://picsum.photos/v2/list?page=2&limit=24');
        const data = await response.json();
        setImages(data);
      } catch (error) {
        console.error("Failed to fetch images from Picsum", error);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  const handleImageSelect = (imageUrl) => {
    onSelect(imageUrl);
  };

  // 2. Wrap the entire JSX in ReactDOM.createPortal
  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={styles.title}>Choose an image</h3>
        {loading ? (
          <p>Loading images...</p>
        ) : (
          <div className={styles.grid}>
            {images.map(image => (
              <div 
                key={image.id} 
                className={styles.gridItem} 
                onClick={() => handleImageSelect(image.download_url)}
              >
                <img src={image.download_url} alt={`Photo by ${image.author}`} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.getElementById('modal-root') // 3. Tell it to render in our new "doorway"
  );
};

export default ImagePickerModal;