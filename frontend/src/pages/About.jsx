import { Link } from "react-router-dom";
import Navbar from "../components/jsx/Navbar.jsx";
import "../pages/css/About.css";
import Footer from "../components/jsx/Footer.jsx";

const features = [
    {
        icon: "🏡",
        title: "Wide Property Choices",
        description:
            "Explore a variety of residential and commercial properties that match your lifestyle and budget."
    },
    {
        icon: "🔒",
        title: "Secure & Reliable",
        description:
            "Our platform focuses on secure user authentication and reliable property management."
    },
    {
        icon: "🤝",
        title: "Direct Communication",
        description:
            "Connect buyers and property owners through inquiries, booking requests and property visits."
    },
    {
        icon: "⚡",
        title: "Easy Management",
        description:
            "Manage property listings, users, inquiries and bookings through a simple digital platform."
    }
];

const services = [
    {
        number: "01",
        title: "Buy Properties",
        description:
            "Find your dream home or investment property with convenient property browsing and search."
    },
    {
        number: "02",
        title: "Sell Properties",
        description:
            "Property owners can list their properties and manage buyer inquiries in one place."
    },
    {
        number: "03",
        title: "Rent Properties",
        description:
            "Discover rental properties that suit your requirements, preferences and budget."
    },
    {
        number: "04",
        title: "Property Management",
        description:
            "Manage property listings, visits, bookings and communication through one platform."
    }
];

export default function About() {
    return (
        <>
        <Navbar />

        <main className="about-page">

            {/*Hero Section*/}
            <section className="about-hero">
                <div className="about-hero-overlay"></div>
                <div className="container about-hero-content">
                    <span className="about-kicker">ABOUT UEstateVHQ</span>
                    <h1>Making Every Property a Home</h1>
                    <span>Journey with Us</span>
                    <p>Your trusted digital destination for exploring, buying, selling and managing properties with confidence and convenience.</p>
                    <Link to="/Properties" className="about-primary-btn">Explore Properties
                    <span>➡️</span>
                    </Link>
                </div>
            </section>

            {/*Story*/}
            <section className="about-story section-spacing">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="about-story-visual">
                                <div className="story-image-main">
                                    <div className="story-image-content">
                                    <span>YOUR PROPERTY</span>
                                    <h3>Your Dreams.
                                        <br />
                                        Our Platform.
                                    </h3>
                                    </div>
                                </div>

                                <div className="story-floating-card">
                                    <span className="story-card-icon">🏡</span>
                                    <div>
                                        <h4>One Platform</h4>
                                        <p>Complete your real estate journey with our integrated solution.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div clasName="about-section-heading">
                                <span className="section-label">OUR STORY</span>
                                <h2>Redifining Real Estate Management.
                                    <span>Find Your Perfect Home</span>
                                </h2>
                                <p>UEstateVHQ is a real estate management platform designed to make property transactions and management easier, faster and more organized.</p>
                                <p>We bring buyers, property owners and administarators together through a centralized platform where users can explore property listing, manage inquiries, schedule visits and handle booking requests.</p>
                                <p>Our goal is to simplify the real estate experience through technology, transperancy and convenience.</p>
                                <Link to="/Contact" className="about-text-link">Get in Touch
                                <span>➡️</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*Mission and Vision*/}
            <section className="about-purpose">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-md-6">
                            <div className="purpose-card mission-card">
                                <span className="section-label">OUR MISSION</span>
                                <h2>Making Property Descisions Easier</h2>
                                <p>Our mission is to simplify real estate activities by providing a user-friendly platform that connects buyers and property owners while making property discovery and management more efficient.</p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="purpose-card vision-card">
                                <span className="purpose-icon">🌟</span>
                                <span className="section-label">OUR VISION</span>
                                <h2>Creating a Smarter Real Estate Future</h2>
                                <p>We envision a connected real estate ecosystem where technology makes property buying, selling, renting and management more accessible, transparent and convenient.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*why choose us */}
            <section className="about-features section-spacing">
                <div className="container">
                    <div className="about-heading-center">
                        <span className="section-label">WHY CHOOSE US?</span>
                        <h2>Everything You Need,</h2>
                        <span>ALL in One Place</span>
                        <p>We combine convenience, accesibility and technology to deliver a seamless real estate experience.</p>
                    </div>

                    <div className="row g-4">
                        {features.map((feature, index) => (
                            <div className="col-sm-6 col-lg-3" key={feature.title}>
                                <div className="feature-card">
                                    <div className="feature-icon">{feature.icon}</div>
                                    <span className="feature-number">0{index + 1}</span>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*services*/}
            <section className="about-services section-spacing">
                <div className="container">
                    <div className="about-heading-center">
                        <span className="section-label">WHAT WE OFFER?</span>
                        <h2>Complete Real Estate <span>Solutions</span></h2>
                        <p>From finding your next home to managing property listings, we make every step simpler.</p>
                    </div>
                    <div className="row g-4">
                        {services.map((service) => (
                            <div className="col-md-6 col-lg-3" key={service.number}>
                                <div className="service-card">
                                    <span>{service.number}</span>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*call to action*/}
            <section className="about-cta">
                <div className="container">
                    <div className="about-cta-content">
                        <span className="section-label">LET's GET STARTED</span>
                        <h2>Your Next Home Awaits</h2>
                        <p>Discover proeprties, connect with owners and experience a smarter way to find your dream home.</p>
                        <Link to="/Properties" className="about-primary-btn">Discover Properties<span>➡️</span></Link>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
        </>
    );
}