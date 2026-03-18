// app.js
const { useState, useEffect } = React;
const { Phone, MapPin, Clock, ShieldCheck, Zap, Scissors, ChevronRight, CheckCircle2, Navigation } = lucide;

// --- Components ---

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="logo cursor-pointer" onClick={() => scrollTo('home')}>
                    <span className="text-primary">G</span>eethika <span style={{fontWeight: 300, opacity: 0.7, marginLeft: '0.5rem'}}>Seat Covers</span>
                </div>
                <div className="nav-links">
                    <a href="#features" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('features'); }}>Features</a>
                    <a href="#collection" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('collection'); }}>Collection</a>
                    <a href="#finance" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('finance'); }}>Finance</a>
                    <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contact</a>
                </div>
            </div>
        </nav>
    );
};

const Hero = () => {
    const scrollToCollection = () => {
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    };
    
    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">Premium Quality Guaranteed</div>
                    <h1 className="hero-title">
                        Elevate your ride. <br/>
                        <span className="text-gradient">Protect your comfort.</span>
                    </h1>
                    <p className="hero-desc">
                        Geethika Finance & Seat Covers provides the most luxurious, durable, and custom-fit seat covers for all motorcycles. Easy financing available.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={scrollToCollection}>
                            View Collection <ChevronRight size={20} />
                        </button>
                        <a href="#contact" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>
                            Visit Store
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Features = () => {
    const features = [
        {
            icon: <ShieldCheck size={28} />,
            title: "Ultimate Durability",
            desc: "Weather-resistant, scratch-proof premium leather and synthetic blends designed to outlast your original seat."
        },
        {
            icon: <Scissors size={28} />,
            title: "Custom Fit & Tailoring",
            desc: "Precision stitched locally to perfectly hug the contours of any bike model—from sports bikes to classic cruisers."
        },
        {
            icon: <Zap size={28} />,
            title: "Quick Installation",
            desc: "Drive in and ride out. Our expert team ensures a flawless, bubble-free installation in under 30 minutes."
        }
    ];

    return (
        <section id="features" className="section" style={{ backgroundColor: 'var(--bg-dark)' }}>
            <div className="container">
                <h2 className="section-title">Why choose <span className="text-gradient">Geethika?</span></h2>
                <p className="section-subtitle">We don't just cover seats; we completely transform your riding experience with unmatched quality materials.</p>
                
                <div className="features-grid">
                    {features.map((feature, idx) => (
                        <div key={idx} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Products = () => {
    const products = [
        {
            id: 1,
            title: "The Urban Sport 'Crimson'",
            desc: "High-grip dark leather with custom diamond stitching and striking red contrast threading. Perfect for aggressive riding.",
            image: "product1.png",
            tag: "Sport Bikes",
            price: "Premium"
        },
        {
            id: 2,
            title: "The Classic 'Heritage'",
            desc: "Vintage brown ribbed leather that develops a beautiful patina over time. Designed for modern classics and cruisers.",
            image: "product2.png",
            tag: "Cruisers / Classics",
            price: "Luxury"
        },
        {
            id: 3,
            title: "The Aero 'Carbon'",
            desc: "Futuristic carbon-fiber texture mixed with high-density foam lines. Maximum airflow and weather resistance.",
            image: "product3.png",
            tag: "High-Performance",
            price: "Elite"
        }
    ];

    return (
        <section id="collection" className="section products">
            <div className="container">
                <h2 className="section-title">Our Premium <span className="text-primary">Collection</span></h2>
                <p className="section-subtitle">Discover our highest rated seat covers, engineered for comfort and styled for impact.</p>
                
                <div className="products-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image-wrap">
                                <img src={product.image} alt={product.title} className="product-image" />
                            </div>
                            <div className="product-content">
                                <span className="product-tag">{product.tag}</span>
                                <h3 className="product-title">{product.title}</h3>
                                <p className="product-desc">{product.desc}</p>
                                <div className="product-footer">
                                    <span className="product-price">{product.price}</span>
                                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', borderRadius: '8px' }}>
                                        Inquire
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Finance = () => {
    return (
        <section id="finance" className="section" style={{ background: 'var(--bg-dark)' }}>
            <div className="container">
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '1.5rem', padding: '4rem 2rem', textAlign: 'center' }}>
                    <h2 className="section-title" style={{ marginBottom: '1rem' }}>Easy Finance <span className="text-gradient">Options</span></h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.1rem' }}>
                        Don't let budget hold back your bike's upgrade. Geethika Finance offers instant approvals with absolute zero hidden charges.
                    </p>
                    
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle2 color="var(--primary)" /> <span>0% Downpayment Available</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle2 color="var(--primary)" /> <span>Instant Store Approval</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle2 color="var(--primary)" /> <span>Flexible EMI Tenure</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className="cta-content">
                    <h2 className="cta-title">Ready to upgrade your ride?</h2>
                    <p className="hero-desc" style={{ margin: '0 auto 2.5rem' }}>
                        Visit our store today and feel the difference. Our experts are ready to recommend the perfect fit.
                    </p>
                    <a href="#contact" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.25rem' }}>
                        Get Directions <Navigation size={22} />
                    </a>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="logo">
                            <span className="text-primary">G</span>eethika <span style={{fontWeight: 300, opacity: 0.7, marginLeft: '0.5rem', fontSize: '1.2rem'}}>Finance</span>
                        </div>
                        <p className="footer-desc">
                            The ultimate destination for premium motorcycle seat covers and hassle-free vehicle financing. Quality you can trust, comfort you can feel.
                        </p>
                    </div>
                    
                    <div className="footer-col">
                        <h4>Contact Us</h4>
                        <div className="contact-info">
                            <div className="contact-item">
                                <MapPin className="contact-icon" size={20} />
                                <div>
                                    123 Rider Avenue,<br/>
                                    Motorcycle District,<br/>
                                    City Center, 500001
                                </div>
                            </div>
                            <div className="contact-item">
                                <Phone className="contact-icon" size={20} />
                                <div>+91 98765 43210</div>
                            </div>
                            <div className="contact-item">
                                <Clock className="contact-icon" size={20} />
                                <div>Mon - Sat: 9:00 AM - 8:00 PM<br/>Sunday: Closed</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#collection">Collection</a></li>
                            <li><a href="#finance">Finance Options</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Geethika Finance and Seat Covers. All rights reserved. Built with React.
                </div>
            </div>
        </footer>
    );
};

// --- App Container ---
const App = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Features />
            <Products />
            <Finance />
            <CTA />
            <Footer />
        </div>
    );
};

// Render React 18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
