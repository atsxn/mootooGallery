// components/ImageCard.jsx

const ImageCard = ({ image, onClick }) => {
    return (
        <div
            className="image-card"
            onClick={onClick}
        >
            <div className="image-container">
                <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                />
            </div>

            {/* Overlay */}
            <div className="image-overlay">
                <div className="image-title">
                    <h3>{image.title}</h3>
                </div>
            </div>
        </div>
    );
};

export default ImageCard;