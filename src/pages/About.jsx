
import { Link } from "react-router-dom";
import {
  FiGlobe,
  FiHeart,
  FiCompass,
  FiShield,
  FiUsers,
  FiAward,
  FiMapPin,
  FiArrowUpRight,
  FiCheckCircle
} from "react-icons/fi";

import "../styles/About.css";

const values = [
  {
    icon: <FiHeart />,
    title: "Travel With Passion",
    description: "We believe every journey should create meaningful experiences and lasting memories."
  },
  {
    icon: <FiShield />,
    title: "Trust & Transparency",
    description: "We focus on honest guidance, clear communication and reliable travel planning."
  },
  {
    icon: <FiCompass />,
    title: "Explore More",
    description: "We encourage travelers to discover new cultures, places and perspectives."
  },
  {
    icon: <FiUsers />,
    title: "People First",
    description: "Your comfort, preferences and travel experience are at the heart of every plan."
  }
];

const benefits = [
  "Carefully selected travel experiences",
  "Flexible travel planning options",
  "Support throughout your journey",
  "Transparent package information",
  "Experiences for different travel styles",
  "Personalized trip recommendations"
];

const team = [
  {
    name: "Alex Morgan",
    role: "Founder & Travel Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80"
  },
  {
    name: "Sophia Williams",
    role: "Travel Experience Manager",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80"
  },
  {
    name: "Daniel Carter",
    role: "Destination Specialist",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80"
  }
];

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-overlay">
          <div className="container about-hero-content">
            <span className="about-eyebrow">ABOUT WANDERWORLD</span>
            <h1>We Turn Travel Dreams Into <span>Real Journeys</span></h1>
            <p>
              Discover the world with confidence, comfort and unforgettable
              experiences. Every journey begins with a story.
            </p>
            <Link to="/packages" className="about-primary-button">
              Explore Our Packages <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="container section about-story-section">
        <div className="about-story-grid">
          <div className="about-story-images">
            <img
              className="about-story-main-image"
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&auto=format&fit=crop&q=85"
              alt="Traveler exploring a beautiful destination"
              loading="lazy"
            />
            <div className="about-story-small-image">
              <img
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&auto=format&fit=crop&q=85"
                alt="Beautiful lake and mountain scenery"
                loading="lazy"
              />
            </div>
            <div className="about-image-caption">
              <FiGlobe />
              <span>Explore beyond boundaries</span>
            </div>
          </div>

          <div className="about-story-content">
            <span className="about-eyebrow">OUR STORY</span>
            <h2>Making Every Journey <span>Meaningful</span></h2>
            <p>
              At WanderWorld, we believe travel is more than visiting new
              places. It is about discovering different cultures, meeting
              people, enjoying new experiences and creating memories that
              stay with you.
            </p>
            <p>
              Our goal is to make travel planning simple and inspiring. From
              relaxing beach holidays to exciting mountain adventures, we
              bring together travel ideas that help you find your perfect
              getaway.
            </p>

            <div className="about-story-points">
              <div><FiCheckCircle /> Thoughtfully planned experiences</div>
              <div><FiCheckCircle /> Travel ideas for every explorer</div>
              <div><FiCheckCircle /> A focus on comfort and convenience</div>
            </div>

            <Link to="/destinations" className="about-text-link">
              Discover Destinations <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-stats-section">
        <div className="container about-stats-grid">
          <div><FiGlobe /><strong>25+</strong><span>Destinations</span></div>
          <div><FiUsers /><strong>200+</strong><span>Happy Travelers</span></div>
          <div><FiCompass /><strong>50+</strong><span>Travel Experiences</span></div>
          <div><FiAward /><strong>4.9/5</strong><span>Traveler Rating</span></div>
        </div>
      </section>

      <section className="container section about-mission-section">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHAT DRIVES US</span>
          <h2 className="section-title">Our Mission & Vision</h2>
          <p className="section-subtitle">
            Creating better ways for people to discover and experience the world.
          </p>
        </div>

        <div className="about-mission-grid">
          <article className="about-mission-card">
            <div className="about-mission-icon"><FiCompass /></div>
            <h3>Our Mission</h3>
            <p>
              To make travel planning accessible, inspiring and convenient
              by connecting travelers with memorable destinations and
              thoughtfully designed experiences.
            </p>
          </article>

          <article className="about-mission-card vision-card">
            <div className="about-mission-icon"><FiGlobe /></div>
            <h3>Our Vision</h3>
            <p>
              To inspire more people to explore the world with curiosity,
              confidence and respect for the cultures and places they discover.
            </p>
          </article>
        </div>
      </section>

      <section className="about-values-section">
        <div className="container section">
          <div className="about-section-heading">
            <span className="about-eyebrow">WHAT WE BELIEVE IN</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that shape every travel experience we create.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((item) => (
              <article className="about-value-card" key={item.title}>
                <div className="about-value-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section about-why-section">
        <div className="about-why-grid">
          <div className="about-why-content">
            <span className="about-eyebrow">THE WANDERWORLD DIFFERENCE</span>
            <h2>Why Travel With <span>WanderWorld?</span></h2>
            <p>
              Your time away should be about enjoying the journey, not
              worrying about the planning. We aim to make every step easier.
            </p>

            <div className="about-benefits-grid">
              {benefits.map((item) => (
                <div key={item}>
                  <FiCheckCircle />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link to="/contact" className="about-primary-button">
              Talk to Our Team <FiArrowUpRight />
            </Link>
          </div>

          <div className="about-why-image">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&auto=format&fit=crop&q=85"
              alt="Beautiful travel landscape"
              loading="lazy"
            />
            <div className="about-why-image-note">
              <FiMapPin />
              <div>
                <strong>Your Next Adventure</strong>
                <span>Starts with WanderWorld</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team-section">
        <div className="container section">
          <div className="about-section-heading">
            <span className="about-eyebrow">THE PEOPLE BEHIND THE JOURNEY</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              A passionate team dedicated to making your travel planning easier.
            </p>
          </div>

          <div className="about-team-grid">
            {team.map((member) => (
              <article className="about-team-card" key={member.name}>
                <div className="about-team-image">
                  <img src={member.image} alt={member.name} loading="lazy" />
                </div>
                <div className="about-team-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-bottom-cta">
        <div className="container">
          <span className="about-eyebrow">LET'S EXPLORE TOGETHER</span>
          <h2>Your Next Chapter Starts With a Journey</h2>
          <p>
            Find your inspiration, choose your destination and let us help
            you plan something memorable.
          </p>
          <div className="about-cta-actions">
            <Link to="/packages" className="about-primary-button">
              Explore Packages <FiArrowUpRight />
            </Link>
            <Link to="/contact" className="about-secondary-button">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
