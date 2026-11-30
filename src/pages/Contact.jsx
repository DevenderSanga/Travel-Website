
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle
} from "react-icons/fi";
import "../styles/Contact.css";

function Contact() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: searchParams.get("package") || searchParams.get("destination") || "",
    travelDate: "",
    travelers: "2",
    budget: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingEnquiries = JSON.parse(
      localStorage.getItem("ww_enquiries") || "[]"
    );

    const newEnquiry = {
      id: Date.now(),
      ...form,
      submittedAt: new Date().toISOString()
    };

    localStorage.setItem(
      "ww_enquiries",
      JSON.stringify([...existingEnquiries, newEnquiry])
    );

    setSuccess(true);

    setForm({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelDate: "",
      travelers: "2",
      budget: "",
      message: ""
    });
  };

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <div className="container">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1>Let's Plan Your Next Adventure</h1>
          <p>
            Tell us where you want to go. Our travel experts
            will help you create a journey worth remembering.
          </p>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container">

          <div className="contact-heading">
            <span className="section-tag">CONTACT US</span>
            <h2 className="section-title">
              We'd Love to Hear From You
            </h2>
            <p className="section-subtitle">
              Have a question or ready to start planning?
              Send us an enquiry and we'll get back to you.
            </p>
          </div>

          <div className="contact-layout">

            <div className="contact-info">

              <div className="contact-info-header">
                <h3>Contact Information</h3>
                <p>
                  Reach out to us through any of these channels.
                </p>
              </div>

              <div className="contact-info-list">

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FiMail />
                  </div>
                  <div>
                    <h4>Email Us</h4>
                    <p>hello@wanderworld.com</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FiPhone />
                  </div>
                  <div>
                    <h4>Call Us</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FiMapPin />
                  </div>
                  <div>
                    <h4>Our Location</h4>
                    <p>Hyderabad, Telangana, India</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FiClock />
                  </div>
                  <div>
                    <h4>Working Hours</h4>
                    <p>Monday – Saturday, 9 AM – 6 PM</p>
                  </div>
                </div>

              </div>

              <div className="contact-info-note">
                <h4>Let's make your dream trip happen!</h4>
                <p>
                  From choosing a destination to planning every
                  detail, we're here to make your travel experience
                  smooth and memorable.
                </p>
              </div>

            </div>

            <div className="contact-form-card">

              <div className="contact-form-heading">
                <span className="section-tag">TRAVEL ENQUIRY</span>
                <h3>Tell Us About Your Trip</h3>
                <p>Fill in the details below and we'll contact you.</p>
              </div>

              {success && (
                <div className="contact-success">
                  <FiCheckCircle />
                  <span>
                    Your enquiry has been submitted successfully!
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">

                <div className="contact-form-grid">

                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone Number *</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-destination">
                      Destination / Package *
                    </label>
                    <input
                      id="contact-destination"
                      type="text"
                      name="destination"
                      placeholder="Where would you like to go?"
                      value={form.destination}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-date">Travel Date</label>
                    <input
                      id="contact-date"
                      type="date"
                      name="travelDate"
                      min={new Date().toISOString().split("T")[0]}
                      value={form.travelDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-travelers">
                      Number of Travelers
                    </label>
                    <select
                      id="contact-travelers"
                      name="travelers"
                      value={form.travelers}
                      onChange={handleChange}
                    >
                      <option value="1">1 Traveler</option>
                      <option value="2">2 Travelers</option>
                      <option value="3">3 Travelers</option>
                      <option value="4">4 Travelers</option>
                      <option value="5">5 Travelers</option>
                      <option value="6+">6+ Travelers</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="contact-budget">Estimated Budget</label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select your budget</option>
                      <option value="Below ₹25,000">Below ₹25,000</option>
                      <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                      <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                      <option value="₹1,00,000 – ₹2,00,000">₹1,00,000 – ₹2,00,000</option>
                      <option value="Above ₹2,00,000">Above ₹2,00,000</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="contact-message">Your Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      placeholder="Tell us more about your dream trip..."
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Enquiry <FiSend />
                </button>

                <p className="contact-form-note">
                  Your information is stored locally in this demo.
                </p>

              </form>

            </div>

          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="container">
          <h2>Your Next Journey Starts Here</h2>
          <p>
            Discover new places, create beautiful memories,
            and let WanderWorld take care of the details.
          </p>
        </div>
      </section>

    </main>
  );
}

export default Contact;
