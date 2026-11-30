
import { Link } from "react-router-dom";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiArrowUpRight
} from "react-icons/fi";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              ✈ Wander<span>World</span>
            </Link>

            <p>
              Discover the world with WanderWorld.
              We create unforgettable travel experiences
              and help turn your dream journeys into reality.
            </p>

            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><FiInstagram /></a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><FiFacebook /></a>
              <a href="https://www.twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter"><FiTwitter /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/packages">Tour Packages</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-links">
            <h3>Top Destinations</h3>
            <Link to="/destinations">Bali</Link>
            <Link to="/destinations">Switzerland</Link>
            <Link to="/destinations">Maldives</Link>
            <Link to="/destinations">Greece</Link>
            <Link to="/destinations">Dubai</Link>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <p>
              <FiMapPin />
              <span>India</span>
            </p>

            <p>
              <FiPhone />
              <span>Contact us for travel enquiries</span>
            </p>

            <p>
              <FiMail />
              <span>hello@wanderworld.com</span>
            </p>

            <Link to="/contact" className="footer-contact-link">
              Send an Enquiry <FiArrowUpRight />
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} WanderWorld.
            All rights reserved.
          </p>

          <p>Made for the love of travel.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
