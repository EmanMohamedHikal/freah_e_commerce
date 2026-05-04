"use client";

import ImageGallery from "react-image-gallery";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

type Props = {
  images: string[];
};

export default function ProductGallery({ images }: Props) {
  const galleryImages = images.map((img) => ({
    original: img,
    thumbnail: img,
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
      <ImageGallery
        items={galleryImages}
        showPlayButton={false}
        showFullscreenButton={false}
        showNav={false} 
        showThumbnails={true}
        thumbnailPosition="bottom"
        slideDuration={450}

        renderLeftNav={(onClick, disabled) => (
          <button
            onClick={onClick}
            disabled={disabled}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-md p-3 rounded-full"
          >
            <FaChevronLeft />
          </button>
        )}

        renderRightNav={(onClick, disabled) => (
          <button
            onClick={onClick}
            disabled={disabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-md p-3 rounded-full"
          >
            <FaChevronRight />
          </button>
        )}
      />
    </div>
  );
}