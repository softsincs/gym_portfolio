import React, { useState } from 'react';

const MediaGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { id: 1, title: 'Intense Training Camp', type: 'wide', src: '/media/gallery_training_1778796810648.png' },
    { id: 2, title: 'Professional Match', type: 'tall', src: '/media/gallery_match_1778796825620.png' },
    { id: 3, title: 'Premium Gloves', type: 'square', src: '/media/gallery_gloves_1778796840880.png' },
    { id: 4, title: 'Championship Belt', type: 'wide', src: '/media/gallery_belt_1778796856085.png' },
  ];

  const openLightbox = (img) => {
    setSelectedImage(img);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="media" style={{ backgroundColor: 'var(--bg-color)', paddingTop: '6rem' }}>
      <h2 className="section-title">Media & Highlights</h2>
      
      <div className="gallery-grid">
        {images.map((img) => (
          <div 
            key={img.id} 
            className={`gallery-item ${img.type}`}
            onClick={() => openLightbox(img)}
          >
            <div className="gallery-img-placeholder" style={{ background: 'transparent' }}>
              <img src={img.src} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div className="gallery-overlay">
                <i className="fas fa-expand"></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <i className="fas fa-times"></i>
            </button>
            <div className="lightbox-img-placeholder large" style={{ background: 'transparent', padding: '0', border: 'none' }}>
              <img src={selectedImage.src} alt={selectedImage.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MediaGallery;
