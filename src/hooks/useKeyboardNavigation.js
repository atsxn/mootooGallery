// hooks/useKeyboardNavigation.js
import { useEffect } from 'react';

export const useKeyboardNavigation = ({
    selectedImage,
    currentIndex,
    closeLightbox,
    navigateImage
}) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!selectedImage) return;

            switch (e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowRight':
                    navigateImage('next');
                    break;
                case 'ArrowLeft':
                    navigateImage('prev');
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [selectedImage, currentIndex, closeLightbox, navigateImage]);
};