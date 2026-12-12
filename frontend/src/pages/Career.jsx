import Navbar from "../components/jsx/Navbar.jsx";
import { Link } from "react-router-dom";
import "../pages/css/Career.css";
import Footer from "../components/jsx/Footer.jsx";

const benefits = [
    {
        icon: "🚀",
        title: "Growth Opportunities",
        description:
            "Learn new skills, explore opportunities and grow professionally with every experience."
    },
    {
        icon: "🤝",
        title: "Collaborative Culture",
        description:
            "Work with a team that values creativity, teamwork and sharing new ideas."
    },
    {
        icon: "💡",
        title: "Innovation & Learning",
        description:
            "Explore modern technologies and contribute innovative ideas to the real estate industry."
    },
    {
        icon: "🌟",
        title: "Meaningful Work",
        description:
            "Be part of a platform that makes property discovery and management easier for people."
    }
];

const openings = [
    {
        title: "Frontend Developer",
        department: "Engineering",
        type: "Full Time",
        location: "Greater Noida",
        description:
            "Build responsive and user-friendly interfaces using React, JavaScript, HTML and CSS.",
        skills: "React.js, JavaScript, HTML, CSS, Bootstrap"
    },
    {
        title: "Backend Developer",
        department: "Engineering",
        type: "Full Time",
        location: "Greater Noida",
        description:
            "Develop scalable backend services, REST APIs and secure application functionality.",
        skills: "Java, Spring Boot, REST APIs, MySQL"
    },
    {
        title: "UI/UX Designer",
        department: "Design",
        type: "Full Time",
        location: "Greater Noida",
        description:
            "Design intuitive digital experiences and create engaging user interfaces.",
        skills: "Figma, Wireframing, Prototyping, UI Design"
    },
    {
        title: "Real Estate Executive",
        department: "Sales",
        type: "Full Time",
        location: "Greater Noida",
        description:
            "Assist customers with property inquiries, client communication and property requirements.",
        skills: "Communication, Customer Relationship, Sales"
    }
];

const steps = [
    {
        number: "01",
        title: "Explore Opportunities",
        description: "Find a position that matches your interests and skills."
    },
    {
        number: "02",
        title: "Submit Application",
        description: "Share your resume and relevant professional details."
    },
    {
        number: "03",
        title: "Interview Process",
        description: "Connect with our team and showcase your abilities."
    },
    {
        number: "04",
        title: "Start Your Journey",
        description: "Take the next step and grow with UEstateVHQ."
    }
];

export default function Career() {
    return (
        <>
        <Navbar />
        <main className="career-page">

            {/*Hero Section*/}
            <section className="career-hero">
                <div className="career--hero-overlay"></div>

                <div className="container career-hero-content">
                    <span className="career-kicker">CAREERS AT UEstateVHQ</span>
                    <h1>Build Your Future With Us</h1>
                    <span>Grow with us.</span>
                    <p>Join our team that believes in innovation,collaboration and building smarter real estate experiences through technology.</p>
                    <a href="/Contact" className="career-primary-btn">Explore Opportunities</a>
                </div>
            </section>

            {/*Intro*/}
            <section className="career-itro career-spacing">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <div className="career-intro-image">
                                <div className="career-image-label">
                                    <span>BUILD</span>
                                    <h3>Something Great Together.</h3>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <span className="career-section-label">YOUR NEXT CHAPTER</span>
                            <h2>More Than Just A Job,
                                <span>It's An Opportunity</span>
                            </h2>
                            <p>At UEstateVHQ, we believe that great ideas come from passionate people. We are building a digital real estate platform that brings property buyers, owners and administrators together.</p>
                            <p>We welcome diverse perspectives and encourage innovation in everything we do.</p>
                            <Link to="/Contact" className="career-primary-link">
                            Join us <span>➡️</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Opportunities */}
            <section className="career-benefits career-spacing">
                <div className="container">
                    <div className="career-heading-center">
                        <span className="career-section-label">WHY JOIN US?</span>
                        <h2>A Place Where You Can
                            <span>Grow, Thrive and Succeed</span>
                        </h2>
                        <p>We believe in creating an environment where people can learn, contribute and achieve their professional goals.</p>
                    </div>

                    <div className="row g-4">
                        {benefits.map((benefit) => (
                            <div className="col-sm-6 col-lg-3" key={benefit.title}>
                                <div className="career-benefit-card">
                                    <div className="career-benefit-icon">{benefit.icon}</div>
                                    <h3>{benefit.title}</h3>
                                    <p>{benefit.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*job openings */}
            <section className="career-openings career-spacing" id="career-openings">
                <div className="container">
                    <div className="career-heading-center">
                        <span className="career-section-label">OPEN POSITIONS</span>
                        <h2>Find Your Next
                            <span>Career Opportunity</span>
                        </h2>
                        <p>Explore our current job openings and find the perfect fit for your skills and experience.</p>
                    </div>

                    <div className="row g-4">
                        {openings.map((job) => (
                            <div className="col-lg-6" key={job.title}>
                                <div className="career-job-card">
                                    <div className="career-job-top">
                                        <div>
                                            <span className="career-job-department">{job.department}</span>
                                            <h3>{job.title}</h3>
                                        </div>
                                        <span className="career-job-icon">↗</span>
                                    </div>
                                    <div className="career-job-meta">
                                        <span>◷ {job.type}</span>
                                        <span>📍 {job.location}</span>
                                    </div>
                                    <p>{job.description}</p>
                                    <div className="career-skills">
                                        <strong>Skills:</strong>{job.skills}
                                    </div>
                                    <a href={`mailto:satyamthegreat1995@gmail.com?subject=${encodeURIComponent(`Application for ${job.title}`)}`} className="career-apply-btn">Apply Now <span>→</span></a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*application process*/}
            <section className="career-process career-spacing">
                <div className="container">
                    <div className="career-heading-center">
                        <span className="career-section-label">HOW TO JOIN US?</span>
                        <h2>Your Journey Starts <span>With Four Steps</span></h2>
                    </div>
                    <div className="row g-4">
                        {steps.map((step) => (
                            <div className="col-sm-6 col-lg-3" key={step.number}>
                                <div className="career-step-card">
                                    <span className="career-step-number">{step.number}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/*Call to Action*/}
            <section className="career-cta">
                <div className="container">
                    <div className="career-cta-content">
                        <span className="career-section-label">LET's Build Together</span>
                        <h2>Don't See The Right Role?
                            <br />We'd Still Love To Hear From You.
                        </h2>
                        <p>Send us your resume and tell us how you can contribute to the UEstateVHQ team.</p>
                        <a href="mailto:satyamthegreat1995@gmail.com?subject=Career%200Oppurtunity%20at%20UEstateVHQ" className="career-primary-btn">Send Your Resume <span>➡️</span></a>
                    </div>
                </div>
            </section>
        </main>

        <Footer />
        </>
    );
}