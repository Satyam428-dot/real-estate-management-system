import { useState } from "react";
import "./../css/FAQ.css";

const faqData = [
    {
        question: "What is UEstateVHQ?",
        answer:
            "UEstateVHQ is a real estate management platform that connects property buyers and owners. Users can explore property listings, submit inquiries, schedule visits and manage booking requests through one platform."
    },
    {
        question: "How can I find a property on UEstateVHQ?",
        answer:
            "You can browse available properties through our Properties page. Explore different listings, view property details and find options that match your requirements."
    },
    {
        question: "Can I list my property on UEstateVHQ?",
        answer:
            "Yes! Registered property owners can add property listings, upload property details and images, and manage their listings through their owner dashboard."
    },
    {
        question: "How can I schedule a property visit?",
        answer:
            "You can select your preferred property and submit a visit request. The property owner can review and manage your visit request."
    },
    {
        question: "How do I book a property?",
        answer:
            "Registered buyers can submit booking requests for properties they are interested in. The owner can review the request and update its booking status."
    },
    {
        question: "Is registration required to use the platform?",
        answer:
            "You can explore publicly available property listings without an account. However, registration and login may be required for features such as booking requests, property visits and property management."
    },
    {
        question: "How can I contact a property owner?",
        answer:
            "You can use the available inquiry or communication options on the property details page to connect with the property owner."
    },
    {
        question: "How can I get support?",
        answer:
            "For any questions or assistance, visit our Contact page and send us a message. Our team will be happy to help."
    }
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <div className="container">

                <div className="faq-heading">
                    <span className="faq-kicker">
                        GOT QUESTIONS?
                    </span>

                    <h2>
                        Frequently Asked <span>Questions</span>
                    </h2>

                    <p>
                        Find answers to common questions about buying,
                        selling, renting and managing properties with UEstateVHQ.
                    </p>
                </div>

                <div className="faq-wrapper">
                    <div className="faq-list">

                        {faqData.map((faq, index) => (
                            <div
                                className={`faq-item ${
                                    activeIndex === index ? "active" : ""
                                }`}
                                key={index}
                            >
                                <button
                                    type="button"
                                    className="faq-question"
                                    onClick={() => toggleFAQ(index)}
                                    aria-expanded={activeIndex === index}
                                >
                                    <span className="faq-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="faq-question-text">
                                        {faq.question}
                                    </span>

                                    <span className="faq-toggle">
                                        {activeIndex === index ? "−" : "+"}
                                    </span>
                                </button>

                                <div
                                    className={`faq-answer ${
                                        activeIndex === index ? "show" : ""
                                    }`}
                                >
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>

                <div className="faq-bottom">
                    <p>Still have questions?</p>

                    <a href="/Contact" className="faq-contact-link">
                        Contact Our Team <span>→</span>
                    </a>
                </div>

            </div>
        </section>
    );
}
