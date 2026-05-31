import {
  FaShieldAlt,
  FaBroom,
  FaBug,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";
import axios from "axios";
import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendInquiry = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/contact",
        formData,
      );

      alert(response.data.message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.log(error);

      alert("Failed to send inquiry");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="website">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          {/* <FaShieldAlt /> */}
          <img
            src="/shivdatt-logo.jpg"
            alt="Shivdatt Logo"
            style={{ width: "40px", height: "40px", marginRight: "10px" }}
          />
          <span>Shivdatt Security Services</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="overlay">
          <div className="hero-content">
            <h1>Your Trusted Partner in Security & Facility Management</h1>

            <p>
              Professional Security Services, Housekeeping Solutions, and Pest
              Control Services designed for residential, commercial, and
              industrial clients.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="primary-btn">
                Get Free Consultation
              </a>

              <a href="#services" className="secondary-btn">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="container">
          <div className="section-title">
            <h2>About Us</h2>
            <p>
              Reliable manpower and professional service solutions tailored to
              your needs.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <h3>Who We Are</h3>

              <p>
                Shivdatt Security Services is committed to delivering reliable,
                disciplined, and high-quality facility management solutions. We
                provide professionally trained staff and dependable support for
                homes, offices, societies, industries, and commercial spaces.
              </p>
            </div>

            <div className="about-card">
              <h3>Our Mission</h3>

              <p>
                Our mission is to create safe, clean, and secure environments
                through trusted manpower, advanced service standards, and
                customer-first support.
              </p>
            </div>

            <div className="about-card">
              <h3>Why Choose Us</h3>

              <ul>
                <li>
                  <FaCheckCircle /> Trained & Verified Staff
                </li>

                <li>
                  <FaCheckCircle /> Reliable 24/7 Support
                </li>

                <li>
                  <FaCheckCircle /> Affordable Service Plans
                </li>

                <li>
                  <FaCheckCircle /> Professional Management
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>
              Comprehensive solutions to maintain safety, hygiene, and comfort.
            </p>
          </div>

          <div className="service-grid">
            <div className="service-card">
              <div className="icon">
                <FaShieldAlt />
              </div>

              <h3>Security Services</h3>

              <p>
                Professional security guards for residential societies,
                corporate offices, warehouses, construction sites, and events.
                Our staff is trained for vigilance, discipline, and rapid
                response.
              </p>
            </div>

            <div className="service-card">
              <div className="icon">
                <FaBroom />
              </div>

              <h3>Housekeeping Services</h3>

              <p>
                Complete housekeeping and cleaning solutions for offices,
                apartments, hospitals, schools, and commercial establishments
                with focus on hygiene and professionalism.
              </p>
            </div>

            <div className="service-card">
              <div className="icon">
                <FaBug />
              </div>

              <h3>Pest Control Services</h3>

              <p>
                Effective pest management services for termites, cockroaches,
                rodents, mosquitoes, and other pests using safe and modern
                treatment methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY / TESTIMONIALS */}
      <section className="section gallery" id="gallery">
        <div className="container">
          <div className="section-title">
            <h2>Client Trust & Excellence</h2>
            <p>
              We focus on professionalism, reliability, and long-term customer
              relationships.
            </p>
          </div>

          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p>
                “Professional guards and excellent service quality. Highly
                recommended for societies and offices.”
              </p>

              <h4>- Residential Society Client</h4>
            </div>

            <div className="testimonial-card">
              <p>
                “Very reliable housekeeping staff and quick response from the
                management team.”
              </p>

              <h4>- Corporate Office Client</h4>
            </div>

            <div className="testimonial-card">
              <p>
                “Pest control service was effective and professionally handled.
                Great experience.”
              </p>

              <h4>- Commercial Client</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <div className="container">
          <div className="section-title">
            <h2>Contact Us</h2>
            <p>
              Reach out today for professional service solutions and quotations.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="info-card">
                <FaPhoneAlt />
                <div>
                  <h4>Phone</h4>
                  <p>9321010107</p>
                  <p>9619151384</p>
                </div>
              </div>

              <div className="info-card">
                <FaEnvelope />
                <div>
                  <h4>Email</h4>
                  <p>shivdattservice@gmail.com</p>
                </div>
              </div>

              <div className="info-card">
                <FaMapMarkerAlt />
                <div>
                  <h4>Service Area</h4>
                  <p>Mumbai & Nearby Areas</p>
                </div>
              </div>
            </div>

            <div className="contact-form google-form-card">
              <h3>Submit Your Inquiry</h3>

              <p>
                Fill out our quick inquiry form and our team will contact you
                shortly.
              </p>

              <a
                href={import.meta.env.VITE_GOOGLE_FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="google-form-btn"
              >
                Open Inquiry Form
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* GOOGLE MAP */}

      <section className="map-section">
        <iframe
          title="Shivdatt Security Services Location"
          src={import.meta.env.VITE_GOOGLE_MAP_LINK}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>Shivdatt Security Services</h3>

        <p>Trusted Security, Housekeeping & Pest Control Solutions.</p>

        <p>© 2026 Shivdatt Security Services. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
