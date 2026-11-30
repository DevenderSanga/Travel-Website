
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiMapPin,
  FiArrowRight,
  FiArrowUpRight,
  FiCompass,
  FiShield,
  FiHeadphones,
  FiStar,
  FiSend
} from "react-icons/fi";

import "../styles/Home.css";

const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85",
    packages: "12 Packages"
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=85",
    packages: "8 Packages"
  },
  {
    id: 3,
    name: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=85",
    packages: "10 Packages"
  },
  {
    id: 4,
    name: "Maldives",
    country: "Maldives",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=85",
    packages: "6 Packages"
  }
];

const packages = [
  {
    id: 1,
    name: "Bali Tropical Escape",
    location: "Bali, Indonesia",
    duration: "5 Days / 4 Nights",
    price: "₹35,999",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85",
    tag: "BEST SELLER"
  },
  {
    id: 2,
    name: "Swiss Mountain Adventure",
    location: "Switzerland",
    duration: "7 Days / 6 Nights",
    price: "₹89,999",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=85",
    tag: "POPULAR"
  },
  {
    id: 3,
    name: "Maldives Luxury Retreat",
    location: "Maldives",
    duration: "4 Days / 3 Nights",
    price: "₹54,999",
    rating: "5.0",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=85",
    tag: "LUXURY"
  }
];

const benefits = [
  {
    icon: <FiCompass />,
    title: "Handpicked Destinations",
    description: "Discover carefully selected destinations and unforgettable experiences."
  },
  {
    icon: <FiShield />,
    title: "Trusted Travel Experts",
    description: "Travel with confidence with our dedicated travel planning team."
  },
  {
    icon: <FiHeadphones />,
    title: "24/7 Travel Support",
    description: "We're here to help you throughout your travel journey."
  }
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Hyderabad, India",
    text: "WanderWorld made our Bali vacation absolutely wonderful. Everything was perfectly organized!",
    rating: 5
  },
  {
    name: "Rahul Mehta",
    location: "Mumbai, India",
    text: "Amazing experience from booking to the final day. The team made our Swiss trip memorable.",
    rating: 5
  },
  {
    name: "Ananya Reddy",
    location: "Bangalore, India",
    text: "Beautiful destinations, great hotels and excellent support. Highly recommended!",
    rating: 5
  }
];

function Home() {
  const [search, setSearch] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href =
      `/packages?search=${encodeURIComponent(search.trim())}`;
  };

  const handleNewsletter = (e) => {
    e.preventDefault();

    const subscribers = JSON.parse(
      localStorage.getItem("ww_newsletter") || "[]"
    );

    if (subscribers.includes(email.trim().toLowerCase())) {
      setMessage("You are already subscribed!");
      return;
    }

    subscribers.push(email.trim().toLowerCase());

    localStorage.setItem(
      "ww_newsletter",
      JSON.stringify(subscribers)
    );

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content container">
          <span className="hero-tag">
            <FiCompass /> EXPLORE THE WORLD WITH US
          </span>

          <h1>
            Discover Your Next
            <span> Great Adventure</span>
          </h1>

          <p>
            Explore breathtaking destinations, experience
            unforgettable journeys and create memories
            that last a lifetime.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <div className="search-field">
              <FiMapPin />
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button type="submit">
              <FiSearch /> Explore Now
            </button>
          </form>

          <div className="hero-stats">
            <div>
              <strong>50+</strong>
              <span>Destinations</span>
            </div>
            <div>
              <strong>200+</strong>
              <span>Happy Travelers</span>
            </div>
            <div>
              <strong>100+</strong>
              <span>Tour Packages</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom-label">
          YOUR JOURNEY STARTS HERE
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="section destinations-section">
        <div className="container">

          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE THE WORLD</span>
              <h2 className="section-title">
                Popular Destinations
              </h2>
              <p className="section-subtitle">
                Find your perfect escape among the world's
                most beautiful places.
              </p>
            </div>

            <Link to="/destinations" className="view-all">
              View All Destinations <FiArrowUpRight />
            </Link>
          </div>

          <div className="destination-grid">
            {destinations.map((item) => (
              <Link
                to="/destinations"
                className="destination-card"
                key={item.id}
              >
                <img src={item.image} alt={item.name} />

                <div className="destination-gradient"></div>

                <div className="destination-info">
                  <span>{item.country}</span>
                  <h3>{item.name}</h3>
                  <p>{item.packages}</p>
                </div>

                <span className="destination-arrow">
                  <FiArrowUpRight />
                </span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* PACKAGES */}
      <section className="section packages-section">
        <div className="container">

          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED EXPERIENCES</span>
              <h2 className="section-title">
                Our Popular Packages
              </h2>
              <p className="section-subtitle">
                Thoughtfully designed travel experiences
                for every kind of explorer.
              </p>
            </div>

            <Link to="/packages" className="view-all">
              View All Packages <FiArrowUpRight />
            </Link>
          </div>

          <div className="package-grid">
            {packages.map((item) => (
              <article className="package-card" key={item.id}>
                <div className="package-image">
                  <img src={item.image} alt={item.name} />
                  <span className="package-tag">{item.tag}</span>
                </div>

                <div className="package-content">
                  <div className="package-location">
                    <FiMapPin /> {item.location}
                  </div>

                  <h3>{item.name}</h3>

                  <div className="package-meta">
                    <span>{item.duration}</span>
                    <span className="package-rating">
                      <FiStar /> {item.rating}
                    </span>
                  </div>

                  <div className="package-footer">
                    <div>
                      <small>Starting from</small>
                      <strong>{item.price}</strong>
                    </div>

                    <Link to="/packages" aria-label={`Explore ${item.name}`}>
                      <FiArrowUpRight />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section benefits-section">
        <div className="container">

          <div className="center-heading">
            <span className="eyebrow">WHY WANDERWORLD</span>
            <h2 className="section-title">
              Travel Better. Explore More.
            </h2>
            <p className="section-subtitle">
              We take care of the details so you can focus
              on making beautiful memories.
            </p>
          </div>

          <div className="benefits-grid">
            {benefits.map((item, index) => (
              <div className="benefit-card" key={index}>
                <div className="benefit-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="promo-section container">
        <div className="promo-content">
          <span className="eyebrow">YOUR NEXT ADVENTURE AWAITS</span>
          <h2>
            The World Is Waiting.
            <span> Let's Explore It.</span>
          </h2>
          <p>
            Start planning your dream vacation today.
            Let us help you create an unforgettable journey.
          </p>

          <Link to="/contact" className="promo-button">
            Plan Your Journey <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">

          <div className="center-heading">
            <span className="eyebrow">TRAVELER STORIES</span>
            <h2 className="section-title">
              Memories Made With Us
            </h2>
            <p className="section-subtitle">
              Hear from travelers who explored the world
              with WanderWorld.
            </p>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <article className="testimonial-card" key={index}>
                <div className="testimonial-stars">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <FiStar key={i} />
                  ))}
                </div>

                <p>"{item.text}"</p>

                <div className="testimonial-person">
                  <div className="testimonial-avatar">
                    {item.name.charAt(0)}
                  </div>

                  <div>
                    <h4>{item.name}</h4>
                    <span>{item.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section">
        <div className="container newsletter-content">
          <div>
            <span className="eyebrow">TRAVEL INSPIRATION</span>
            <h2>Get Inspired for Your Next Trip</h2>
            <p>
              Subscribe for travel inspiration and exciting
              destination updates.
            </p>
          </div>

          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <div className="newsletter-input">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                Subscribe <FiSend />
              </button>
            </div>

            {message && (
              <p className="newsletter-message" role="status">
                {message}
              </p>
            )}
          </form>
        </div>
      </section>

    </main>
  );
}

export default Home;
