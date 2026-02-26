import { useState } from 'react';
import Header from './Header';
import GalleryGrid from './GalleryGrid';
import Lightbox from './Lightbox';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { sampleImages } from '../image/image';

const ImageGallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (image, index) => {
        setSelectedImage(image); /*รูปที่โชว์อยู่คือรูปไหน*/
        setCurrentIndex(index);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'unset';
    };

    const navigateImage = (direction) => {
        const newIndex = direction === 'next'
            ? (currentIndex + 1) % sampleImages.length
            : (currentIndex - 1 + sampleImages.length) % sampleImages.length;

        setCurrentIndex(newIndex);
        setSelectedImage(sampleImages[newIndex]);
    };

    // Custom hook for keyboard navigation
    useKeyboardNavigation({
        selectedImage,
        currentIndex,
        closeLightbox,
        navigateImage
    });

    return (
        <div className="gallery-container">
            <Header />

            <main className="main-content">
                <GalleryGrid
                    images={sampleImages}
                    onImageClick={openLightbox}
                />
            </main>

            {selectedImage && (
                <Lightbox
                    selectedImage={selectedImage}
                    currentIndex={currentIndex}
                    totalImages={sampleImages.length}
                    onClose={closeLightbox}
                    onNavigate={navigateImage}
                />
            )}
        </div>
    );
};

export default ImageGallery;