import React from "react";

export const Image = ({ title, largeImage, smallImage }) => {
  return (
    <div className="thumbnail gallery-card">
      <div className="hover-bg">
        <a
          href={largeImage}
          title={title}
          data-lightbox-gallery="gallery1"
          className="gallery-link"
        >
          <img src={smallImage} className="img-responsive" alt={title} />
          <span className="gallery-caption">{title}</span>
        </a>
      </div>
    </div>
  );
};
