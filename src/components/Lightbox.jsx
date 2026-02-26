// components/Lightbox.jsx
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Lightbox = ({
    selectedImage,
    currentIndex,
    totalImages,
    onClose,
    onNavigate
}) => {
    return (
        <div className="lightbox">
            {/* Close button */}
            <button
                onClick={onClose}
                className="lightbox-btn close-btn"
                aria-label="Close lightbox"
            >
                <X size={24} />
            </button>

            {/* Navigation buttons */}
            <button
                onClick={() => onNavigate('prev')}
                className="lightbox-btn nav-btn-left"
                aria-label="Previous image"
            >
                <ChevronLeft size={24} />
            </button>

            <button
                onClick={() => onNavigate('next')}
                className="lightbox-btn nav-btn-right"
                aria-label="Next image"
            >
                <ChevronRight size={24} />
            </button>

            {/* Image container */}
            <div className="lightbox-image-container">
                <img
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    className="lightbox-image"
                />

                {/* Image info */}
                <div className="lightbox-info">
                    <h2 className="lightbox-title">{selectedImage.title}</h2>
                    <p className="lightbox-counter">
                        {currentIndex + 1} of {totalImages}
                    </p>
                </div>
            </div>

            {/* Click outside to close */}
            <div
                className="lightbox-bg"
                onClick={onClose}
            />
        </div>
    );
};

export default Lightbox;