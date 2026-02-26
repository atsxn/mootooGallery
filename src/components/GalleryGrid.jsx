import ImageCard from './ImageCard';

const GalleryGrid = ({ images, onImageClick }) => {
    return (
        <div className="gallery-grid">
            {images.map((image, index) => (
                <ImageCard
                    key={image.id}
                    image={image}
                    index={index}
                    onClick={() => onImageClick(image, index)}
                />
            ))}
        </div>
    );
};

export default GalleryGrid;