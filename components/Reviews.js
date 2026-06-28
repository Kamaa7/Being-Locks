const reviewImages = [
    "images/review1.jpg",
    "images/review2.jpg",
    "images/review3.jpg",
    "images/review4.jpg",
    "images/review5.jpg",
    "images/review6.jpg"
];

const Reviews = () => {
    const [galleryIndex, setGalleryIndex] = React.useState(0);
    const [theme, setTheme] = React.useState('dark');

    const handleGalleryPrev = () => {
        setGalleryIndex((prev) => (prev === 0 ? reviewImages.length - 1 : prev - 1));
    };
    const handleGalleryNext = () => {
        setGalleryIndex((prev) => (prev === reviewImages.length - 1 ? 0 : prev + 1));
    };
    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    // Theme classes
    const sectionBg = theme === 'dark' ? 'bg-gradient-to-b from-gray-900 to-gray-800' : 'bg-gradient-to-b from-gray-100 to-white';
    const containerBg = theme === 'dark' ? 'bg-black' : 'bg-white';
    const borderColor = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';
    const dotActive = theme === 'dark' ? 'bg-blue-500 border-blue-500' : 'bg-blue-600 border-blue-600';
    const dotInactive = theme === 'dark' ? 'bg-gray-500 border-gray-700' : 'bg-gray-300 border-gray-400';
    const iconColor = theme === 'dark' ? 'text-white' : 'text-gray-800';

    return (
        <section className={`py-16 ${sectionBg} transition-colors duration-500`}>
            <div className="container mx-auto px-4 flex flex-col items-center">
                {/* Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className={`mb-6 self-end rounded-full p-2 shadow-md border ${borderColor} transition-colors duration-300 focus:outline-none`}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? (
                        <i className="fas fa-sun text-yellow-400 text-2xl"></i>
                    ) : (
                        <i className="fas fa-moon text-gray-700 text-2xl"></i>
                    )}
                </button>
                {/* Image Gallery Carousel Only */}
                <div className={`relative w-full max-w-xl h-80 flex items-center justify-center ${containerBg} rounded-lg shadow-lg overflow-hidden border ${borderColor} transition-colors duration-500`}>
                    <button onClick={handleGalleryPrev} className={`absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700/70 hover:bg-gray-700/90 ${iconColor} rounded-full p-2 z-10`}>
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <img
                        src={reviewImages[galleryIndex]}
                        alt={`Gallery ${galleryIndex + 1}`}
                        className="object-contain w-full h-full transition-all duration-500"
                    />
                    <button onClick={handleGalleryNext} className={`absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700/70 hover:bg-gray-700/90 ${iconColor} rounded-full p-2 z-10`}>
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>
                <div className="flex mt-4 space-x-2">
                    {reviewImages.map((img, idx) => (
                        <button
                            key={img}
                            onClick={() => setGalleryIndex(idx)}
                            className={`w-4 h-4 rounded-full border-2 transition-colors duration-300 ${galleryIndex === idx ? dotActive : dotInactive}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}; 