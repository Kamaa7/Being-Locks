function About() {
    try {
        return (
            <section id="about" className="section-padding" data-name="about-section">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1" data-name="about-image">
                            <img 
                                src="https://app.trickle.so/storage/public/images/usr_0ce047c440000001/0d9aecaa-52ba-4e34-9e4f-08196ed9fa8a.jpeg" 
                                alt="Being Locks Factory"
                                className="w-full h-auto rounded-lg shadow-lg"
                            />
                        </div>
                        <div className="order-1 md:order-2" data-name="about-content">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">What We Do</h2>
                            <p className="text-text-secondary text-lg leading-relaxed">
                                At Being Locks, we are dedicated to crafting exceptional security solutions that combine 
                                innovation with reliability. Our comprehensive range of products, from precision-engineered 
                                padlocks to sophisticated rack locks, represents our commitment to excellence in the security 
                                industry. With cutting-edge technology and traditional craftsmanship, we ensure that each 
                                product delivers uncompromising protection for residential, commercial, and industrial 
                                applications, making us your trusted partner in security solutions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        );
    } catch (error) {
        console.error('About component error:', error);
        reportError(error);
        return null;
    }
}
